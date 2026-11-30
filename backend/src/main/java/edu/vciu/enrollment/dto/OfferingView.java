package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.OfferingStatus;

/** A course offering with the course and professor names the portal displays. */
public record OfferingView(
        String id,
        String semesterId,
        String courseId,
        String courseCode,
        String courseName,
        int credits,
        String professorId,
        String professorName,
        String schedule,
        int enrolledCount,
        int maxStudents,
        int minStudents,
        OfferingStatus status) {
}
