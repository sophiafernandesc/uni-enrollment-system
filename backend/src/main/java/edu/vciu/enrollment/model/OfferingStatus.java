package edu.vciu.enrollment.model;

public enum OfferingStatus {
    /** Registration period still running. */
    OPEN,
    /** Closed with at least {@link CourseOffering#MIN_STUDENTS} students: the course runs. */
    ACTIVE,
    /** Closed with fewer than {@link CourseOffering#MIN_STUDENTS} students. */
    CANCELLED
}
