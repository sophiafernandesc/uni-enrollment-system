package edu.vciu.enrollment.model;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;

/** A student's choice of one course offering. Embedded in {@link Registration}. */
public class Enrollment {

    private String offeringId;
    private EnrollmentType type;
    private int priority;
    private EnrollmentStatus status;
    private boolean promoted;
    private LocalDateTime enrolledAt;
    private LocalDateTime cancelledAt;

    protected Enrollment() {
    }

    public Enrollment(String offeringId, EnrollmentType type, int priority, LocalDateTime enrolledAt) {
        this.offeringId = offeringId;
        this.type = type;
        this.priority = priority;
        this.status = EnrollmentStatus.ACTIVE;
        this.enrolledAt = enrolledAt;
    }

    public boolean isActive() {
        return status == EnrollmentStatus.ACTIVE;
    }

    public void cancel(LocalDateTime now) {
        if (!isActive()) {
            throw new BusinessRuleException("This enrollment is no longer active.");
        }
        status = EnrollmentStatus.CANCELLED;
        cancelledAt = now;
    }

    public void markCourseCancelled() {
        status = EnrollmentStatus.COURSE_CANCELLED;
    }

    /** Turns an alternate into a first choice when one of the student's first choices is cancelled. */
    public void promote() {
        if (type != EnrollmentType.ALTERNATE) {
            throw new BusinessRuleException("Only alternates can be promoted.");
        }
        type = EnrollmentType.PRIMARY;
        promoted = true;
    }

    public void discard() {
        status = EnrollmentStatus.DISCARDED;
    }

    public String getOfferingId() {
        return offeringId;
    }

    public EnrollmentType getType() {
        return type;
    }

    public int getPriority() {
        return priority;
    }

    public EnrollmentStatus getStatus() {
        return status;
    }

    public LocalDateTime getEnrolledAt() {
        return enrolledAt;
    }

    public LocalDateTime getCancelledAt() {
        return cancelledAt;
    }

    /** True for a first choice that started as an alternate. */
    public boolean isPromoted() {
        return promoted;
    }
}
