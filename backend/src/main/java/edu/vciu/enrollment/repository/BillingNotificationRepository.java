package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.billing.BillingNotification;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BillingNotificationRepository extends MongoRepository<BillingNotification, String> {
}
