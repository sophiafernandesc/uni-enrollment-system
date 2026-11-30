package edu.vciu.enrollment.billing;

import edu.vciu.enrollment.repository.BillingNotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Stand-in for the real billing system: stores each notification so it can be
 * inspected, and logs it.
 */
@Component
public class RecordingBillingNotifier implements BillingNotifier {

    private static final Logger log = LoggerFactory.getLogger(RecordingBillingNotifier.class);

    private final BillingNotificationRepository repository;

    public RecordingBillingNotifier(BillingNotificationRepository repository) {
        this.repository = repository;
    }

    @Override
    public void notifyRegistration(BillingNotification notification) {
        repository.save(notification);
        log.info("Billing notified: student {} semester {} ({} credits)",
                notification.getStudentId(), notification.getSemesterId(), notification.getTotalCredits());
    }
}
