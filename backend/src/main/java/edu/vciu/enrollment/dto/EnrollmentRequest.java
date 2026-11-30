package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.EnrollmentType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record EnrollmentRequest(@NotBlank String offeringId, @NotNull EnrollmentType type) {
}
