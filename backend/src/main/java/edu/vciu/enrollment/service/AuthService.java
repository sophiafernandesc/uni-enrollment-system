package edu.vciu.enrollment.service;

import edu.vciu.enrollment.dto.AuthResponse;
import edu.vciu.enrollment.dto.LoginRequest;
import edu.vciu.enrollment.exception.InvalidCredentialsException;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.repository.UserRepository;
import edu.vciu.enrollment.security.TokenService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, TokenService tokenService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
    }

    /** UC01 — Fazer login. Validates the password and issues a token whose subject is the user id. */
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.username())
                .filter(found -> passwordEncoder.matches(request.password(), found.getPasswordHash()))
                .orElseThrow(InvalidCredentialsException::new);
        return new AuthResponse(tokenService.issue(user), user.getRole(), user.getName());
    }
}
