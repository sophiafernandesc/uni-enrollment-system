package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record CourseRequest(@NotBlank String code, @NotBlank String name, @Min(1) int credits) {
}
