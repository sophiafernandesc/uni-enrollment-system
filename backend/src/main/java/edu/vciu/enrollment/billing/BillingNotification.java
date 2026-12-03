package edu.vciu.enrollment.billing;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/** What the billing system receives after a student confirms a semester registration. */
@Document(collection = "billing_notifications")
public class BillingNotification {

    @Id
    private String id;
    private String studentId;
    private String semesterId;
    private List<String> offeringIds;
    private int totalCredits;
    private LocalDateTime createdAt;

    protected BillingNotification() {
    }

    public BillingNotification(String studentId, String semesterId, List<String> offeringIds, int totalCredits,
                               LocalDateTime createdAt) {
        this.studentId = studentId;
        this.semesterId = semesterId;
        this.offeringIds = List.copyOf(offeringIds);
        this.totalCredits = totalCredits;
        this.createdAt = createdAt;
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

    public List<String> getOfferingIds() {
        return offeringIds;
    }

    public int getTotalCredits() {
        return totalCredits;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
