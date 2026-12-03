package edu.vciu.enrollment.dto;

import java.time.LocalDateTime;
import java.util.List;

/** One semester of the student's academic history. {@code credits} counts the first choices that run. */
public record SemesterRecordView(String semesterId, String semesterName, boolean registrationClosed,
                                 LocalDateTime confirmedAt, int credits, List<CourseRecordView> courses) {
}
