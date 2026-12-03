package edu.vciu.enrollment.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import edu.vciu.enrollment.billing.BillingNotification;
import edu.vciu.enrollment.billing.BillingNotifier;
import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.dto.RegistrationRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.OfferingStatus;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.repository.RegistrationRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.test.util.ReflectionTestUtils;

class RegistrationServiceTest {

    private static final ZoneId ZONE = ZoneId.of("America/New_York");
    private static final LocalDateTime DURING_PERIOD = LocalDateTime.of(2026, 11, 30, 10, 0);
    private static final LocalDateTime AFTER_PERIOD = LocalDateTime.of(2026, 12, 12, 10, 0);
    private static final LocalDateTime NOW = DURING_PERIOD;

    private final RegistrationRepository registrationRepository = mock(RegistrationRepository.class);
    private final CourseOfferingService courseOfferingService = mock(CourseOfferingService.class);
    private final SemesterService semesterService = mock(SemesterService.class);
    private final BillingNotifier billingNotifier = mock(BillingNotifier.class);

    private final RegistrationRequest fourPlusOne =
            new RegistrationRequest(List.of("o1", "o2", "o3", "o4"), List.of("o5"));

    @BeforeEach
    void setUp() {
        Semester spring = new Semester("Spring 2027");
        ReflectionTestUtils.setField(spring, "id", "spring");
        spring.definePeriod(LocalDateTime.of(2026, 11, 23, 0, 0), LocalDateTime.of(2026, 12, 11, 23, 59));
        when(semesterService.findCurrent()).thenReturn(spring);

        when(registrationRepository.findByStudentIdAndSemesterId("ana", "spring")).thenReturn(Optional.empty());
        when(registrationRepository.save(any())).thenAnswer(call -> call.getArgument(0));
        when(courseOfferingService.findInSemester(anyString(), anyString()))
                .thenAnswer(call -> offering(call.getArgument(0)));
        when(courseOfferingService.find(anyString())).thenAnswer(call -> offering(call.getArgument(0)));
        when(courseOfferingService.reserveSeat(anyString())).thenReturn(true);
        when(courseOfferingService.toViews(anyList())).thenReturn(List.of(new OfferingView("o3", "spring", "c3",
                "FRE 150", "French Culture & Cinema", 4, "p1", "Hélène Marchand", "Fri 9:00", 60, 60, 3, OfferingStatus.OPEN)));
        when(courseOfferingService.totalCredits(anyList())).thenAnswer(call -> 4 * call.<List<?>>getArgument(0).size());
    }

    @Test
    void registerReservesEveryFirstChoiceAndNotifiesBillingOnce() {
        Registration registration = service(DURING_PERIOD).register("ana", fourPlusOne);

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(4);
        assertThat(registration.countActive(EnrollmentType.ALTERNATE)).isEqualTo(1);
        verify(courseOfferingService, times(4)).reserveSeat(anyString());
        verify(courseOfferingService, never()).reserveSeat("o5");

        ArgumentCaptor<BillingNotification> billing = ArgumentCaptor.forClass(BillingNotification.class);
        verify(billingNotifier, times(1)).notifyRegistration(billing.capture());
        assertThat(billing.getValue().getOfferingIds()).containsExactly("o1", "o2", "o3", "o4");
        assertThat(billing.getValue().getTotalCredits()).isEqualTo(16);
    }

    @Test
    void fullFirstChoiceGivesBackTheSeatsAlreadyTaken() {
        when(courseOfferingService.reserveSeat("o3")).thenReturn(false);

        assertThatThrownBy(() -> service(DURING_PERIOD).register("ana", fourPlusOne))
                .isInstanceOf(BusinessRuleException.class)
                .hasMessageContaining("FRE 150 French Culture & Cinema is full");

        verify(courseOfferingService).releaseSeat("o1");
        verify(courseOfferingService).releaseSeat("o2");
        verify(registrationRepository, never()).save(any());
        verify(billingNotifier, never()).notifyRegistration(any());
    }

    @Test
    void registrationOutsideThePeriodIsBlocked() {
        assertThatThrownBy(() -> service(AFTER_PERIOD).register("ana", fourPlusOne))
                .isInstanceOf(BusinessRuleException.class)
                .hasMessage("Registration for Spring 2027 is closed.");
        verify(courseOfferingService, never()).reserveSeat(anyString());
    }

    @Test
    void cancellingOutsideThePeriodIsBlocked() {
        assertThatThrownBy(() -> service(AFTER_PERIOD).cancelEnrollment("ana", "o1"))
                .isInstanceOf(BusinessRuleException.class);
        verify(courseOfferingService, never()).releaseSeat(anyString());
    }

    @Test
    void aSecondRegistrationForTheSameSemesterIsRejected() {
        when(registrationRepository.findByStudentIdAndSemesterId("ana", "spring"))
                .thenReturn(Optional.of(new Registration("ana", "spring")));

        assertThatThrownBy(() -> service(DURING_PERIOD).register("ana", fourPlusOne))
                .isInstanceOf(BusinessRuleException.class)
                .hasMessageContaining("already registered");
    }

    @Test
    void cancellingAFirstChoiceReleasesTheSeatAndUpdatesBilling() {
        when(registrationRepository.findByStudentIdAndSemesterId("ana", "spring"))
                .thenReturn(Optional.of(confirmedRegistration()));

        Registration registration = service(DURING_PERIOD).cancelEnrollment("ana", "o1");

        assertThat(registration.countActive(EnrollmentType.PRIMARY)).isEqualTo(3);
        verify(courseOfferingService).releaseSeat("o1");
        ArgumentCaptor<BillingNotification> billing = ArgumentCaptor.forClass(BillingNotification.class);
        verify(billingNotifier).notifyRegistration(billing.capture());
        assertThat(billing.getValue().getOfferingIds()).containsExactly("o2", "o3", "o4");
    }

    @Test
    void cancellingAnAlternateDoesNotTouchSeatsOrBilling() {
        when(registrationRepository.findByStudentIdAndSemesterId("ana", "spring"))
                .thenReturn(Optional.of(confirmedRegistration()));

        service(DURING_PERIOD).cancelEnrollment("ana", "o5");

        verify(courseOfferingService, never()).releaseSeat(anyString());
        verify(billingNotifier, never()).notifyRegistration(any());
    }

    @Test
    void enrollmentAndCancellationTimesComeFromTheClock() {
        Registration registered = service(DURING_PERIOD).register("ana", fourPlusOne);
        assertThat(registered.getConfirmedAt()).isEqualTo(DURING_PERIOD);
        assertThat(registered.getEnrollments()).allSatisfy(e -> assertThat(e.getEnrolledAt()).isEqualTo(DURING_PERIOD));

        LocalDateTime later = LocalDateTime.of(2026, 12, 1, 15, 30);
        when(registrationRepository.findByStudentIdAndSemesterId("ana", "spring")).thenReturn(Optional.of(registered));
        Registration cancelled = service(later).cancelEnrollment("ana", "o1");

        assertThat(cancelled.getEnrollments().getFirst().getCancelledAt()).isEqualTo(later);
    }

    private RegistrationService service(LocalDateTime now) {
        Clock clock = Clock.fixed(now.atZone(ZONE).toInstant(), ZONE);
        return new RegistrationService(registrationRepository, courseOfferingService, semesterService, billingNotifier, clock);
    }

    private static Registration confirmedRegistration() {
        Registration registration = new Registration("ana", "spring");
        List.of("o1", "o2", "o3", "o4").forEach(id -> registration.addEnrollment(id, EnrollmentType.PRIMARY, NOW));
        registration.addEnrollment("o5", EnrollmentType.ALTERNATE, NOW);
        return registration;
    }

    private static CourseOffering offering(String id) {
        CourseOffering offering = new CourseOffering("spring", "course-" + id, "p1", "Mon/Wed 9:00");
        ReflectionTestUtils.setField(offering, "id", id);
        return offering;
    }
}
