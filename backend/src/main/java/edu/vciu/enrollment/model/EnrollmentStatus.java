package edu.vciu.enrollment.model;

public enum EnrollmentStatus {
    ACTIVE,
    /** Cancelled by the student during the registration period. */
    CANCELLED,
    /** The course offering was cancelled for having fewer than three students. */
    COURSE_CANCELLED,
    /** An alternate that was not needed when registration closed. */
    DISCARDED
}
