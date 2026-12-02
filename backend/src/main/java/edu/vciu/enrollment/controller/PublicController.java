package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.RegistrationPeriodView;
import edu.vciu.enrollment.service.SemesterService;
import java.time.Clock;
import java.time.LocalDateTime;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Read-only data for the public website. No sign-in needed. */
@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final SemesterService semesterService;
    private final Clock clock;

    public PublicController(SemesterService semesterService, Clock clock) {
        this.semesterService = semesterService;
        this.clock = clock;
    }

    /** The period set by the secretary's office for the current semester. */
    @GetMapping("/registration-period")
    public RegistrationPeriodView registrationPeriod() {
        return RegistrationPeriodView.of(semesterService.findCurrent(), LocalDateTime.now(clock));
    }
}
