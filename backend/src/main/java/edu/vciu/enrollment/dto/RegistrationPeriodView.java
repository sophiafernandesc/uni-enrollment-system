package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.RegistrationPeriod;
import edu.vciu.enrollment.model.Semester;
import java.time.LocalDateTime;

/** The current semester's registration period, as shown on the public academic calendar. */
public record RegistrationPeriodView(String semesterName, LocalDateTime start, LocalDateTime end,
                                     boolean open, boolean closed) {

    public static RegistrationPeriodView of(Semester semester, LocalDateTime now) {
        RegistrationPeriod period = semester.getRegistrationPeriod();
        return new RegistrationPeriodView(semester.getName(),
                period == null ? null : period.getStart(),
                period == null ? null : period.getEnd(),
                semester.isRegistrationOpen(now),
                period != null && period.isClosed());
    }
}
