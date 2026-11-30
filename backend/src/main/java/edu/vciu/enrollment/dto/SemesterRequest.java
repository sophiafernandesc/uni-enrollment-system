package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.NotBlank;

public record SemesterRequest(@NotBlank String name) {
}
