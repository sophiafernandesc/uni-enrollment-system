package edu.vciu.enrollment.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import edu.vciu.enrollment.dto.AuthResponse;
import edu.vciu.enrollment.dto.LoginRequest;
import edu.vciu.enrollment.exception.InvalidCredentialsException;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.repository.UserRepository;
import edu.vciu.enrollment.security.TokenService;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

class AuthServiceTest {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final TokenService tokenService = mock(TokenService.class);
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final AuthService authService = new AuthService(userRepository, passwordEncoder, tokenService);

    private final Professor whitlock = new Professor("Dana Whitlock", "dana.whitlock",
            passwordEncoder.encode("sunshine87"), "School of Languages & International Studies");

    @BeforeEach
    void setUp() {
        when(userRepository.findByUsername("dana.whitlock")).thenReturn(Optional.of(whitlock));
        when(tokenService.issue(whitlock)).thenReturn("signed-token");
    }

    @Test
    void returnsTokenRoleAndNameForTheRightPassword() {
        AuthResponse response = authService.login(new LoginRequest("dana.whitlock", "sunshine87"));

        assertThat(response.token()).isEqualTo("signed-token");
        assertThat(response.role()).isEqualTo(Role.PROFESSOR);
        assertThat(response.name()).isEqualTo("Dana Whitlock");
    }

    @Test
    void rejectsAWrongPassword() {
        assertThatThrownBy(() -> authService.login(new LoginRequest("dana.whitlock", "wrong")))
                .isInstanceOf(InvalidCredentialsException.class);
    }

    @Test
    void rejectsAnUnknownUserWithTheSameError() {
        assertThatThrownBy(() -> authService.login(new LoginRequest("tommy.vercetti", "sunshine87")))
                .isInstanceOf(InvalidCredentialsException.class)
                .hasMessage("Invalid username or password.");
    }
}
