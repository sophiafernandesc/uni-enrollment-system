package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record PeriodRequest(@NotNull LocalDateTime start, @NotNull LocalDateTime end) {
}
