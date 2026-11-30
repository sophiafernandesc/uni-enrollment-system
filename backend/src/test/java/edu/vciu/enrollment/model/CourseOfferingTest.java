package edu.vciu.enrollment.model;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

class CourseOfferingTest {

    @Test
    void runsWithExactlyThreeStudents() {
        CourseOffering offering = withStudents(3);
        offering.closeRegistration();
        assertThat(offering.getStatus()).isEqualTo(OfferingStatus.ACTIVE);
    }

    @Test
    void isCancelledWithTwoStudents() {
        CourseOffering offering = withStudents(2);
        offering.closeRegistration();
        assertThat(offering.getStatus()).isEqualTo(OfferingStatus.CANCELLED);
    }

    @Test
    void hasNoVacancyAtSixtyStudents() {
        assertThat(withStudents(59).hasVacancy()).isTrue();
        assertThat(withStudents(60).hasVacancy()).isFalse();
        assertThat(withStudents(60).isFull()).isTrue();
    }

    // enrolledCount only changes through the atomic update in CourseOfferingService.
    private static CourseOffering withStudents(int count) {
        CourseOffering offering = new CourseOffering("spring-2027", "eng-101", "prof-1", "Mon/Wed 9:00");
        ReflectionTestUtils.setField(offering, "enrolledCount", count);
        return offering;
    }
}
