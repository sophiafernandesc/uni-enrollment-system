package edu.vciu.enrollment.model;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class RegistrationTest {

    private final Registration registration = new Registration("student-1", "spring-2027");

    @Test
    void acceptsFourFirstChoicesAndTwoAlternates() {
        addPrimaries(4);
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE);

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(4);
        assertThat(registration.countActive(EnrollmentType.ALTERNATE)).isEqualTo(2);
    }

    @Test
    void rejectsAFifthFirstChoice() {
        addPrimaries(4);

        assertThatThrownBy(() -> registration.addEnrollment("primary-5", EnrollmentType.PRIMARY))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void rejectsAThirdAlternate() {
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE);

        assertThatThrownBy(() -> registration.addEnrollment("alt-3", EnrollmentType.ALTERNATE))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void rejectsTheSameCourseTwice() {
        registration.addEnrollment("eng-101", EnrollmentType.PRIMARY);

        assertThatThrownBy(() -> registration.addEnrollment("eng-101", EnrollmentType.ALTERNATE))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void cancellingFreesTheSlot() {
        addPrimaries(4);
        registration.cancelEnrollment("primary-1");

        registration.addEnrollment("primary-5", EnrollmentType.PRIMARY);

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(4);
    }

    @Test
    void aNewAlternateGoesAfterTheRemainingOne() {
        registration.addEnrollment("alt-1", EnrollmentType.ALTERNATE);
        registration.addEnrollment("alt-2", EnrollmentType.ALTERNATE);
        registration.cancelEnrollment("alt-1");

        Enrollment added = registration.addEnrollment("alt-3", EnrollmentType.ALTERNATE);

        assertThat(added.getPriority()).isEqualTo(3);
    }

    @Test
    void confirmRequiresExactlyFourFirstChoices() {
        addPrimaries(3);

        assertThatThrownBy(() -> registration.confirm(LocalDateTime.now()))
                .isInstanceOf(BusinessRuleException.class);

        registration.addEnrollment("primary-4", EnrollmentType.PRIMARY);
        registration.confirm(LocalDateTime.now());
        assertThat(registration.getConfirmedAt()).isNotNull();
    }

    private void addPrimaries(int count) {
        for (int i = 1; i <= count; i++) {
            registration.addEnrollment("primary-" + i, EnrollmentType.PRIMARY);
        }
    }
}
