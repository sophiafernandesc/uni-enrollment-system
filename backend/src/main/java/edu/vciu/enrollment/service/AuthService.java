package edu.vciu.enrollment.service;

import edu.vciu.enrollment.dto.AuthResponse;
import edu.vciu.enrollment.dto.LoginRequest;
import edu.vciu.enrollment.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /** UC01 — Fazer login. Validates the password and issues a token whose subject is the user id. */
    public AuthResponse login(LoginRequest request) {
        throw new UnsupportedOperationException("Not implemented yet");
    }
}
