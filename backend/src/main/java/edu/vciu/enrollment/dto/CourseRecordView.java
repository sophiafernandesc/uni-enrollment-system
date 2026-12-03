package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.EnrollmentStatus;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.OfferingStatus;

/** One course in the student's academic history: how it was chosen and what happened to it. */
public record CourseRecordView(String offeringId, String courseCode, String courseName, int credits,
                               String professorName, String schedule, EnrollmentType type, int priority,
                               boolean promoted, EnrollmentStatus status, OfferingStatus offeringStatus) {
}
