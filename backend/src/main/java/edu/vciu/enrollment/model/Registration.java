package edu.vciu.enrollment.model;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * A student's registration for one semester: up to four first-choice courses
 * and up to two alternates. There is one registration per student and semester.
 */
@Document(collection = "registrations")
@CompoundIndex(name = "student_semester", def = "{'studentId': 1, 'semesterId': 1}", unique = true)
public class Registration {

    public static final int MAX_PRIMARY = 4;
    public static final int MAX_ALTERNATE = 2;

    @Id
    private String id;
    private String studentId;
    private String semesterId;
    private List<Enrollment> enrollments = new ArrayList<>();
    private LocalDateTime confirmedAt;

    protected Registration() {
    }

    public Registration(String studentId, String semesterId) {
        this.studentId = studentId;
        this.semesterId = semesterId;
    }

    public Enrollment addEnrollment(String offeringId, EnrollmentType type, LocalDateTime now) {
        if (hasActiveEnrollment(offeringId)) {
            throw new BusinessRuleException("You already selected this course.");
        }
        int active = countActive(type);
        int limit = type == EnrollmentType.PRIMARY ? MAX_PRIMARY : MAX_ALTERNATE;
        if (active >= limit) {
            throw new BusinessRuleException(type == EnrollmentType.PRIMARY
                    ? "You already have 4 first-choice courses. Remove one or add this course as an alternate."
                    : "You already have 2 alternates. Remove one to add another.");
        }
        Enrollment enrollment = new Enrollment(offeringId, type, nextPriority(type), now);
        enrollments.add(enrollment);
        return enrollment;
    }

    /** A new choice goes after the active ones, even when an earlier one was cancelled. */
    private int nextPriority(EnrollmentType type) {
        return enrollments.stream()
                .filter(e -> e.isActive() && e.getType() == type)
                .mapToInt(Enrollment::getPriority)
                .max()
                .orElse(0) + 1;
    }

    public Enrollment cancelEnrollment(String offeringId, LocalDateTime now) {
        Enrollment enrollment = enrollments.stream()
                .filter(e -> e.isActive() && e.getOfferingId().equals(offeringId))
                .findFirst()
                .orElseThrow(() -> new BusinessRuleException("You are not enrolled in this course."));
        enrollment.cancel(now);
        return enrollment;
    }

    public int countActive(EnrollmentType type) {
        return (int) enrollments.stream().filter(e -> e.isActive() && e.getType() == type).count();
    }

    public boolean hasActiveEnrollment(String offeringId) {
        return enrollments.stream().anyMatch(e -> e.isActive() && e.getOfferingId().equals(offeringId));
    }

    public List<String> activeOfferingIds(EnrollmentType type) {
        return enrollments.stream()
                .filter(e -> e.isActive() && e.getType() == type)
                .map(Enrollment::getOfferingId)
                .toList();
    }

    public void confirm(LocalDateTime now) {
        if (countActive(EnrollmentType.PRIMARY) != MAX_PRIMARY) {
            throw new BusinessRuleException("Choose exactly 4 first-choice courses to confirm your registration.");
        }
        this.confirmedAt = now;
    }

    public String getId() {
        return id;
    }

    public String getStudentId() {
        return studentId;
    }

    public String getSemesterId() {
        return semesterId;
    }

    public List<Enrollment> getEnrollments() {
        return List.copyOf(enrollments);
    }

    public LocalDateTime getConfirmedAt() {
        return confirmedAt;
    }
}
