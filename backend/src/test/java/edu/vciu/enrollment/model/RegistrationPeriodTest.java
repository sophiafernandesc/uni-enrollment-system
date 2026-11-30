package edu.vciu.enrollment.model;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class RegistrationPeriodTest {

    private static final LocalDateTime START = LocalDateTime.of(2026, 11, 23, 0, 0);
    private static final LocalDateTime END = LocalDateTime.of(2026, 12, 11, 23, 59);

    @Test
    void isOpenOnlyBetweenStartAndEnd() {
        RegistrationPeriod period = new RegistrationPeriod(START, END);

        assertThat(period.isOpen(START.minusMinutes(1))).isFalse();
        assertThat(period.isOpen(START)).isTrue();
        assertThat(period.isOpen(END)).isTrue();
        assertThat(period.isOpen(END.plusMinutes(1))).isFalse();
    }

    @Test
    void isClosedAfterTheSecretaryClosesIt() {
        RegistrationPeriod period = new RegistrationPeriod(START, END);
        period.close();
        assertThat(period.isOpen(START.plusDays(1))).isFalse();
    }

    @Test
    void mustStartBeforeItEnds() {
        assertThatThrownBy(() -> new RegistrationPeriod(END, START))
                .isInstanceOf(BusinessRuleException.class);
    }
}
