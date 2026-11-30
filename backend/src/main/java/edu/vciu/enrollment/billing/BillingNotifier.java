package edu.vciu.enrollment.billing;

/** Port to the external billing system, notified after each confirmed registration. */
public interface BillingNotifier {

    void notifyRegistration(BillingNotification notification);
}
