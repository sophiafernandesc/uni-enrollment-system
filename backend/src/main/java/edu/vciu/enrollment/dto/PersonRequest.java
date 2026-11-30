package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** A new student or professor. Students need a registration number and program; professors a department. */
public record PersonRequest(
        @NotNull Role role,
        @NotBlank String name,
        @NotBlank String username,
        @NotBlank @Size(min = 8, message = "must have at least 8 characters") String password,
        String registrationNumber,
        String programId,
        String department) {
}
