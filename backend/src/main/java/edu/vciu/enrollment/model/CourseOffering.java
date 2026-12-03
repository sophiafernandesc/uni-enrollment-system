package edu.vciu.enrollment.model;

import edu.vciu.enrollment.exception.BusinessRuleException;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/** A course offered in a given semester, taught by one professor, with up to 60 seats. */
@Document(collection = "course_offerings")
public class CourseOffering {

    public static final int MAX_STUDENTS = 60;
    public static final int MIN_STUDENTS = 3;

    @Id
    private String id;
    private String semesterId;
    private String courseId;
    private String professorId;
    private String schedule;
    private int enrolledCount;
    private OfferingStatus status = OfferingStatus.OPEN;

    protected CourseOffering() {
    }

    public CourseOffering(String semesterId, String courseId, String professorId, String schedule) {
        this.semesterId = semesterId;
        this.courseId = courseId;
        this.professorId = professorId;
        this.schedule = schedule;
    }

    public boolean hasVacancy() {
        return status == OfferingStatus.OPEN && !isFull();
    }

    public boolean isFull() {
        return enrolledCount >= MAX_STUDENTS;
    }

    /** Gives a seat to a promoted alternate when registration closes. */
    public void takeSeat() {
        if (isFull()) {
            throw new BusinessRuleException("This course is full.");
        }
        enrolledCount++;
    }

    /** Applies the minimum-enrollment rule when the registration period ends. */
    public void closeRegistration() {
        status = enrolledCount >= MIN_STUDENTS ? OfferingStatus.ACTIVE : OfferingStatus.CANCELLED;
    }

    public String getId() {
        return id;
    }

    public String getSemesterId() {
        return semesterId;
    }

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getProfessorId() {
        return professorId;
    }

    public void setProfessorId(String professorId) {
        this.professorId = professorId;
    }

    public String getSchedule() {
        return schedule;
    }

    public void setSchedule(String schedule) {
        this.schedule = schedule;
    }

    public int getEnrolledCount() {
        return enrolledCount;
    }

    public OfferingStatus getStatus() {
        return status;
    }
}
