package edu.vciu.enrollment.service;

import edu.vciu.enrollment.billing.BillingNotifier;
import edu.vciu.enrollment.dto.RegistrationRequest;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.repository.RegistrationRepository;
import org.springframework.stereotype.Service;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final CourseOfferingService courseOfferingService;
    private final BillingNotifier billingNotifier;

    public RegistrationService(RegistrationRepository registrationRepository,
                               CourseOfferingService courseOfferingService,
                               BillingNotifier billingNotifier) {
        this.registrationRepository = registrationRepository;
        this.courseOfferingService = courseOfferingService;
        this.billingNotifier = billingNotifier;
    }

    /**
     * UC03 — Matricular-se em disciplinas. Checks the registration period, reserves a seat in
     * each first choice, saves the registration and notifies the billing system.
     */
    public Registration register(String studentId, RegistrationRequest request) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC03 — Adds one course to an existing registration while the period is open. */
    public Registration addEnrollment(String studentId, String offeringId, EnrollmentType type) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC04 — Cancelar matrícula. Releases the seat while the period is open. */
    public Registration cancelEnrollment(String studentId, String offeringId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC05 — Consultar minhas matrículas, for the current semester. */
    public Registration findCurrent(String studentId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }
}
