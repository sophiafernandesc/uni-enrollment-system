package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Changes to a student or professor. The role stays as it is; a blank password keeps the current one.
 * Students need a registration number and program; professors a department.
 */
public record PersonUpdateRequest(
        @NotBlank String name,
        @NotBlank String username,
        @Size(min = 8, message = "must have at least 8 characters") String password,
        String registrationNumber,
        String programId,
        String department) {
}
