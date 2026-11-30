package edu.vciu.enrollment.exception;

/** Wrong username or password. The message never says which one. */
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException() {
        super("Invalid username or password.");
    }
}
