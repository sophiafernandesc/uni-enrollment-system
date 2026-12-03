package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.EnrollmentRequest;
import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.dto.RegistrationRequest;
import edu.vciu.enrollment.dto.SemesterRecordView;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.service.CourseOfferingService;
import edu.vciu.enrollment.service.RegistrationService;
import edu.vciu.enrollment.service.SemesterService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Student portal. The signed-in user's id comes from the token ({@code auth.getName()}). */
@RestController
@RequestMapping("/api/student")
public class StudentRegistrationController {

    private final RegistrationService registrationService;
    private final CourseOfferingService courseOfferingService;
    private final SemesterService semesterService;

    public StudentRegistrationController(RegistrationService registrationService,
                                         CourseOfferingService courseOfferingService,
                                         SemesterService semesterService) {
        this.registrationService = registrationService;
        this.courseOfferingService = courseOfferingService;
        this.semesterService = semesterService;
    }

    @GetMapping("/semester")
    public Semester semester() {
        return semesterService.findCurrent();
    }

    @GetMapping("/offerings")
    public List<OfferingView> listOfferings() {
        return courseOfferingService.toViews(courseOfferingService.listBySemester(semesterService.findCurrent().getId()));
    }

    /** 204 when the student has not registered for the current semester yet. */
    @GetMapping("/registration")
    public ResponseEntity<Registration> current(Authentication auth) {
        return registrationService.findCurrent(auth.getName())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    /** Every semester the student registered for, newest first. */
    @GetMapping("/history")
    public List<SemesterRecordView> history(Authentication auth) {
        return registrationService.history(auth.getName());
    }

    @PostMapping("/registration")
    @ResponseStatus(HttpStatus.CREATED)
    public Registration register(Authentication auth, @Valid @RequestBody RegistrationRequest request) {
        return registrationService.register(auth.getName(), request);
    }

    @PostMapping("/registration/enrollments")
    public Registration addEnrollment(Authentication auth, @Valid @RequestBody EnrollmentRequest request) {
        return registrationService.addEnrollment(auth.getName(), request.offeringId(), request.type());
    }

    @DeleteMapping("/registration/enrollments/{offeringId}")
    public Registration cancelEnrollment(Authentication auth, @PathVariable String offeringId) {
        return registrationService.cancelEnrollment(auth.getName(), offeringId);
    }
}
