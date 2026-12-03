package edu.vciu.enrollment.service;

import edu.vciu.enrollment.billing.BillingNotification;
import edu.vciu.enrollment.billing.BillingNotifier;
import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.dto.RegistrationRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Enrollment;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.repository.RegistrationRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final CourseOfferingService courseOfferingService;
    private final SemesterService semesterService;
    private final BillingNotifier billingNotifier;
    private final Clock clock;

    public RegistrationService(RegistrationRepository registrationRepository,
                               CourseOfferingService courseOfferingService,
                               SemesterService semesterService,
                               BillingNotifier billingNotifier,
                               Clock clock) {
        this.registrationRepository = registrationRepository;
        this.courseOfferingService = courseOfferingService;
        this.semesterService = semesterService;
        this.billingNotifier = billingNotifier;
        this.clock = clock;
    }

    /**
     * UC03 — Matricular-se em disciplinas. Checks the registration period, reserves a seat in
     * each first choice, saves the registration and notifies the billing system.
     */
    public Registration register(String studentId, RegistrationRequest request) {
        Semester semester = openSemester();
        if (registrationRepository.findByStudentIdAndSemesterId(studentId, semester.getId()).isPresent()) {
            throw alreadyRegistered(semester);
        }
        LocalDateTime now = now();
        Registration registration = new Registration(studentId, semester.getId());
        for (String offeringId : request.primaryOfferingIds()) {
            courseOfferingService.findInSemester(offeringId, semester.getId());
            registration.addEnrollment(offeringId, EnrollmentType.PRIMARY, now);
        }
        for (String offeringId : request.alternateOfferingIds()) {
            requireVacancy(courseOfferingService.findInSemester(offeringId, semester.getId()));
            registration.addEnrollment(offeringId, EnrollmentType.ALTERNATE, now);
        }
        registration.confirm(now);

        List<String> reserved = new ArrayList<>();
        try {
            for (String offeringId : request.primaryOfferingIds()) {
                reserveOrFail(offeringId);
                reserved.add(offeringId);
            }
            Registration saved = registrationRepository.save(registration);
            notifyBilling(saved);
            return saved;
        } catch (DuplicateKeyException ex) {
            reserved.forEach(courseOfferingService::releaseSeat);
            throw alreadyRegistered(semester);
        } catch (RuntimeException ex) {
            reserved.forEach(courseOfferingService::releaseSeat);
            throw ex;
        }
    }

    /** UC03 — Adds one course to an existing registration while the period is open. */
    public Registration addEnrollment(String studentId, String offeringId, EnrollmentType type) {
        Semester semester = openSemester();
        Registration registration = registrationRepository.findByStudentIdAndSemesterId(studentId, semester.getId())
                .orElseThrow(() -> new BusinessRuleException("Confirm your registration before adding more courses."));
        CourseOffering offering = courseOfferingService.findInSemester(offeringId, semester.getId());
        registration.addEnrollment(offeringId, type, now());

        if (type == EnrollmentType.ALTERNATE) {
            requireVacancy(offering);
            return registrationRepository.save(registration);
        }
        reserveOrFail(offeringId);
        try {
            Registration saved = registrationRepository.save(registration);
            notifyBilling(saved);
            return saved;
        } catch (RuntimeException ex) {
            courseOfferingService.releaseSeat(offeringId);
            throw ex;
        }
    }

    /** UC04 — Cancelar matrícula. Releases the seat while the period is open. */
    public Registration cancelEnrollment(String studentId, String offeringId) {
        Semester semester = openSemester();
        Registration registration = registrationRepository.findByStudentIdAndSemesterId(studentId, semester.getId())
                .orElseThrow(() -> new NotFoundException("You have no registration for " + semester.getName() + "."));
        Enrollment cancelled = registration.cancelEnrollment(offeringId, now());
        Registration saved = registrationRepository.save(registration);
        if (cancelled.getType() == EnrollmentType.PRIMARY) {
            courseOfferingService.releaseSeat(offeringId);
            notifyBilling(saved);
        }
        return saved;
    }

    /** UC05 — Consultar minhas matrículas, for the current semester. Empty if the student has not registered. */
    public Optional<Registration> findCurrent(String studentId) {
        Semester semester = semesterService.findCurrent();
        return registrationRepository.findByStudentIdAndSemesterId(studentId, semester.getId());
    }

    private Semester openSemester() {
        Semester semester = semesterService.findCurrent();
        if (!semester.isRegistrationOpen(now())) {
            throw new BusinessRuleException("Registration for " + semester.getName() + " is closed.");
        }
        return semester;
    }

    private void reserveOrFail(String offeringId) {
        if (!courseOfferingService.reserveSeat(offeringId)) {
            throw new BusinessRuleException(label(offeringId)
                    + " is full. Choose another course or add it as an alternate.");
        }
    }

    private void requireVacancy(CourseOffering offering) {
        if (!offering.hasVacancy()) {
            throw new BusinessRuleException(label(offering.getId()) + " is full. Choose another alternate.");
        }
    }

    private String label(String offeringId) {
        OfferingView view = courseOfferingService.toViews(List.of(courseOfferingService.find(offeringId))).getFirst();
        return view.courseCode() + " " + view.courseName();
    }

    /** Sends billing the current list of first-choice courses, after every change to it. */
    private void notifyBilling(Registration registration) {
        List<String> offeringIds = registration.activeOfferingIds(EnrollmentType.PRIMARY);
        billingNotifier.notifyRegistration(new BillingNotification(registration.getStudentId(),
                registration.getSemesterId(), offeringIds, courseOfferingService.totalCredits(offeringIds), now()));
    }

    private BusinessRuleException alreadyRegistered(Semester semester) {
        return new BusinessRuleException("You already registered for " + semester.getName()
                + ". Add or remove courses instead.");
    }

    private LocalDateTime now() {
        return LocalDateTime.now(clock);
    }
}
