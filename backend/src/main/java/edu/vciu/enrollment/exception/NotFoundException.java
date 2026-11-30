package edu.vciu.enrollment.exception;

/** The requested record does not exist. */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
