package edu.vciu.enrollment.service;

import static org.springframework.data.mongodb.core.query.Criteria.where;
import static org.springframework.data.mongodb.core.query.Query.query;

import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.OfferingStatus;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

@Service
public class CourseOfferingService {

    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final MongoTemplate mongoTemplate;

    public CourseOfferingService(CourseOfferingRepository courseOfferingRepository,
                                 RegistrationRepository registrationRepository,
                                 UserRepository userRepository,
                                 CourseRepository courseRepository,
                                 MongoTemplate mongoTemplate) {
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.mongoTemplate = mongoTemplate;
    }

    /** UC02 — Consultar disciplinas ofertadas. */
    public List<CourseOffering> listBySemester(String semesterId) {
        return courseOfferingRepository.findBySemesterId(semesterId);
    }

    /** UC06 — Courses the professor teaches in the semester. */
    public List<CourseOffering> listByProfessor(String professorId, String semesterId) {
        return courseOfferingRepository.findByProfessorIdAndSemesterId(professorId, semesterId);
    }

    /** UC06 — Consultar alunos matriculados. Only the professor who teaches the course may see it. */
    public List<Student> listStudents(String offeringId, String professorId) {
        CourseOffering offering = find(offeringId);
        if (!offering.getProfessorId().equals(professorId)) {
            throw new AccessDeniedException("You can only see the students of your own courses.");
        }
        List<String> studentIds = registrationRepository.findByEnrollmentsOfferingId(offeringId).stream()
                .filter(r -> r.activeOfferingIds(EnrollmentType.PRIMARY).contains(offeringId))
                .map(r -> r.getStudentId())
                .toList();
        return userRepository.findAllById(studentIds).stream()
                .filter(Student.class::isInstance)
                .map(Student.class::cast)
                .sorted(Comparator.comparing(User::getName))
                .toList();
    }

    /**
     * Takes one seat with an atomic increment conditioned on {@code enrolledCount < 60}, so two
     * students cannot take the last seat at the same time. Returns false when the course is full.
     */
    public boolean reserveSeat(String offeringId) {
        CourseOffering updated = mongoTemplate.findAndModify(
                query(where("_id").is(offeringId)
                        .and("status").is(OfferingStatus.OPEN)
                        .and("enrolledCount").lt(CourseOffering.MAX_STUDENTS)),
                new Update().inc("enrolledCount", 1),
                CourseOffering.class);
        return updated != null;
    }

    /** Gives a seat back after a cancellation. */
    public void releaseSeat(String offeringId) {
        mongoTemplate.updateFirst(
                query(where("_id").is(offeringId).and("enrolledCount").gt(0)),
                new Update().inc("enrolledCount", -1),
                CourseOffering.class);
    }

    public CourseOffering find(String offeringId) {
        return courseOfferingRepository.findById(offeringId)
                .orElseThrow(() -> new NotFoundException("Course offering not found."));
    }

    /** The offering, provided it belongs to the given semester. */
    public CourseOffering findInSemester(String offeringId, String semesterId) {
        CourseOffering offering = find(offeringId);
        if (!offering.getSemesterId().equals(semesterId)) {
            throw new NotFoundException("This course is not offered this semester.");
        }
        return offering;
    }

    /** Course and professor names for the given offerings. */
    public List<OfferingView> viewsOf(List<String> offeringIds) {
        return toViews(courseOfferingRepository.findAllById(offeringIds));
    }

    public int totalCredits(List<String> offeringIds) {
        return toViews(courseOfferingRepository.findAllById(offeringIds)).stream()
                .mapToInt(OfferingView::credits)
                .sum();
    }

    /** Adds course and professor names, sorted by course code. */
    public List<OfferingView> toViews(List<CourseOffering> offerings) {
        Map<String, Course> courses = courseRepository.findAllById(
                        offerings.stream().map(CourseOffering::getCourseId).distinct().toList()).stream()
                .collect(Collectors.toMap(Course::getId, Function.identity()));
        Map<String, User> professors = userRepository.findAllById(
                        offerings.stream().map(CourseOffering::getProfessorId).distinct().toList()).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));
        return offerings.stream()
                .map(o -> {
                    Course course = courses.get(o.getCourseId());
                    User professor = professors.get(o.getProfessorId());
                    return new OfferingView(o.getId(), o.getSemesterId(), o.getCourseId(),
                            course == null ? "?" : course.getCode(),
                            course == null ? "Unknown course" : course.getName(),
                            course == null ? 0 : course.getCredits(),
                            o.getProfessorId(),
                            professor == null ? "TBA" : professor.getName(),
                            o.getSchedule(), o.getEnrolledCount(),
                            CourseOffering.MAX_STUDENTS, CourseOffering.MIN_STUDENTS, o.getStatus());
                })
                .sorted(Comparator.comparing(OfferingView::courseCode))
                .toList();
    }
}
