package edu.vciu.enrollment.model;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;

/** Window in which students may enroll in and cancel courses. Embedded in {@link Semester}. */
public class RegistrationPeriod {

    private LocalDateTime start;
    private LocalDateTime end;
    private boolean closed;

    protected RegistrationPeriod() {
    }

    public RegistrationPeriod(LocalDateTime start, LocalDateTime end) {
        if (start == null || end == null || !start.isBefore(end)) {
            throw new BusinessRuleException("The registration period must start before it ends.");
        }
        this.start = start;
        this.end = end;
    }

    public boolean isOpen(LocalDateTime now) {
        return !closed && !now.isBefore(start) && !now.isAfter(end);
    }

    public void close() {
        this.closed = true;
    }

    public LocalDateTime getStart() {
        return start;
    }

    public LocalDateTime getEnd() {
        return end;
    }

    public boolean isClosed() {
        return closed;
    }
}
