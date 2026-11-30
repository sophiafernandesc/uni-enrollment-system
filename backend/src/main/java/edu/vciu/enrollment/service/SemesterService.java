package edu.vciu.enrollment.service;

import edu.vciu.enrollment.dto.OfferingRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Enrollment;
import edu.vciu.enrollment.model.EnrollmentStatus;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.OfferingStatus;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.SemesterRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class SemesterService {

    private final SemesterRepository semesterRepository;
    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final Clock clock;

    public SemesterService(SemesterRepository semesterRepository,
                           CourseOfferingRepository courseOfferingRepository,
                           RegistrationRepository registrationRepository,
                           CourseRepository courseRepository,
                           UserRepository userRepository,
                           Clock clock) {
        this.semesterRepository = semesterRepository;
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
        this.clock = clock;
    }

    public Semester create(String name) {
        return semesterRepository.save(new Semester(name.trim()));
    }

    /** Newest first. */
    public List<Semester> listAll() {
        return semesterRepository.findAll(Sort.by(Sort.Direction.DESC, "_id"));
    }

    public Semester find(String semesterId) {
        return semesterRepository.findById(semesterId)
                .orElseThrow(() -> new NotFoundException("Semester not found."));
    }

    /** The semester students are registering for: the one with an open period, otherwise the newest. */
    public Semester findCurrent() {
        List<Semester> semesters = listAll();
        LocalDateTime now = LocalDateTime.now(clock);
        return semesters.stream()
                .filter(s -> s.isRegistrationOpen(now))
                .findFirst()
                .or(() -> semesters.stream().findFirst())
                .orElseThrow(() -> new NotFoundException("No semester has been created yet."));
    }

    /** UC07 — Gerar currículo do semestre: the course offerings and who teaches each one. */
    public List<CourseOffering> generateCurriculum(String semesterId, List<OfferingRequest> offerings) {
        Semester semester = find(semesterId);
        if (isClosed(semester)) {
            throw new BusinessRuleException("Registration for " + semester.getName() + " is closed. The curriculum can no longer change.");
        }
        List<CourseOffering> created = offerings.stream().map(request -> {
            courseRepository.findById(request.courseId())
                    .orElseThrow(() -> new BusinessRuleException("Choose a course from the catalog."));
            userRepository.findById(request.professorId())
                    .filter(user -> user.getRole() == Role.PROFESSOR)
                    .orElseThrow(() -> new BusinessRuleException("Choose a professor to teach the course."));
            return new CourseOffering(semesterId, request.courseId(), request.professorId(), request.schedule().trim());
        }).toList();
        return courseOfferingRepository.saveAll(created);
    }

    /** UC12 — Definir período de matrículas. */
    public Semester definePeriod(String semesterId, LocalDateTime start, LocalDateTime end) {
        Semester semester = find(semesterId);
        if (isClosed(semester)) {
            throw new BusinessRuleException("Registration for " + semester.getName() + " is already closed.");
        }
        semester.definePeriod(start, end);
        return semesterRepository.save(semester);
    }

    /**
     * UC13 — Encerrar período de matrículas. Courses with at least 3 students become active and
     * the rest are cancelled; alternates replace cancelled first choices in the order chosen.
     */
    public Semester closeRegistration(String semesterId) {
        Semester semester = find(semesterId);
        if (isClosed(semester)) {
            throw new BusinessRuleException("Registration for " + semester.getName() + " is already closed.");
        }
        semester.closeRegistration();

        List<CourseOffering> offerings = courseOfferingRepository.findBySemesterId(semesterId);
        offerings.forEach(CourseOffering::closeRegistration);
        Map<String, CourseOffering> byId = offerings.stream()
                .collect(Collectors.toMap(CourseOffering::getId, Function.identity()));

        List<Registration> registrations = registrationRepository.findBySemesterId(semesterId);
        registrations.forEach(registration -> resolveEnrollments(registration, byId));

        courseOfferingRepository.saveAll(offerings);
        registrationRepository.saveAll(registrations);
        return semesterRepository.save(semester);
    }

    /** Marks first choices in cancelled courses and fills each gap with the next alternate that has a seat. */
    private void resolveEnrollments(Registration registration, Map<String, CourseOffering> offerings) {
        int gaps = 0;
        for (Enrollment enrollment : registration.getEnrollments()) {
            if (enrollment.isActive() && enrollment.getType() == EnrollmentType.PRIMARY
                    && offerings.get(enrollment.getOfferingId()).getStatus() == OfferingStatus.CANCELLED) {
                enrollment.markCourseCancelled();
                gaps++;
            }
        }
        List<Enrollment> alternates = registration.getEnrollments().stream()
                .filter(e -> e.getStatus() == EnrollmentStatus.ACTIVE && e.getType() == EnrollmentType.ALTERNATE)
                .sorted(Comparator.comparingInt(Enrollment::getPriority))
                .toList();
        for (Enrollment alternate : alternates) {
            CourseOffering offering = offerings.get(alternate.getOfferingId());
            if (offering.getStatus() == OfferingStatus.CANCELLED) {
                alternate.markCourseCancelled();
            } else if (gaps > 0 && !offering.isFull()) {
                offering.takeSeat();
                alternate.promote();
                gaps--;
            } else {
                alternate.discard();
            }
        }
    }

    private static boolean isClosed(Semester semester) {
        return semester.getRegistrationPeriod() != null && semester.getRegistrationPeriod().isClosed();
    }
}
