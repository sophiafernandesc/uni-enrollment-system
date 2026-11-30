package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.NotBlank;

public record OfferingRequest(@NotBlank String courseId, @NotBlank String professorId, @NotBlank String schedule) {
}
