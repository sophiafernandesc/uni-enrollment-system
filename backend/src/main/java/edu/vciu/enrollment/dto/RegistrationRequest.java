package edu.vciu.enrollment.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record RegistrationRequest(
        @NotNull @Size(min = 4, max = 4) List<String> primaryOfferingIds,
        @NotNull @Size(max = 2) List<String> alternateOfferingIds) {
}
