package edu.vciu.enrollment.exception;

/** Thrown when a request breaks one of the enrollment rules. The message is shown to the user. */
public class BusinessRuleException extends RuntimeException {

    public BusinessRuleException(String message) {
        super(message);
    }
}
