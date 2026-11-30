package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record ProgramRequest(@NotBlank String name, @Min(1) int credits, @NotNull List<String> courseIds) {
}
