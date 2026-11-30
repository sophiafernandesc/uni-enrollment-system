package edu.vciu.enrollment.dto;

import edu.vciu.enrollment.model.Role;

public record AuthResponse(String token, Role role, String name) {
}
