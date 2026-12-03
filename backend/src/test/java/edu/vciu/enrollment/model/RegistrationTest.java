package edu.vciu.enrollment.model;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class RegistrationTest {

    private static final LocalDateTime NOW = LocalDateTime.of(2026, 11, 30, 10, 0);

    private final Registration registration = new Registration("student-1", "spring-2027");

    @Test
    void acceptsFourFirstChoicesAndTwoAlternates() {
        addPrimaries(4);
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE, NOW);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE, NOW);

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(4);
        assertThat(registration.countActive(EnrollmentType.ALTERNATE)).isEqualTo(2);
    }

    @Test
    void rejectsAFifthFirstChoice() {
        addPrimaries(4);

        assertThatThrownBy(() -> registration.addEnrollment("primary-5", EnrollmentType.PRIMARY, NOW))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void rejectsAThirdAlternate() {
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE, NOW);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE, NOW);

        assertThatThrownBy(() -> registration.addEnrollment("alt-3", EnrollmentType.ALTERNATE, NOW))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void rejectsTheSameCourseTwice() {
        registration.addEnrollment("eng-101", EnrollmentType.PRIMARY, NOW);

        assertThatThrownBy(() -> registration.addEnrollment("eng-101", EnrollmentType.ALTERNATE, NOW))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void cancellingFreesTheSlot() {
        addPrimaries(4);
        registration.cancelEnrollment("primary-1", NOW);

        registration.addEnrollment("primary-5", EnrollmentType.PRIMARY, NOW);

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(4);
    }

    @Test
    void aNewAlternateGoesAfterTheRemainingOne() {
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE, NOW);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE, NOW);
        registration.cancelEnrollment("alt-1", NOW);

        Enrollment added = registration.addEnrollment("alt-3", EnrollmentType.ALTERNATE, NOW);

        assertThat(added.getPriority()).isEqualTo(3);
    }

    @Test
    void confirmRequiresExactlyFourFirstChoices() {
        addPrimaries(3);

        assertThatThrownBy(() -> registration.confirm(NOW))
                .isInstanceOf(BusinessRuleException.class);

        registration.addEnrollment("primary-4", EnrollmentType.PRIMARY, NOW);
        registration.confirm(NOW);
        assertThat(registration.getConfirmedAt()).isNotNull();
    }

    private void addPrimaries(int count) {
        for (int i = 1; i <= count; i++) {
            registration.addEnrollment("primary-" + i, EnrollmentType.PRIMARY, NOW);
        }
    }
}
