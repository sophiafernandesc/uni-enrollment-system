package edu.vciu.enrollment.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import edu.vciu.enrollment.dto.OfferingRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Enrollment;
import edu.vciu.enrollment.model.EnrollmentStatus;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.OfferingStatus;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.SemesterRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

class SemesterServiceTest {

    private static final LocalDateTime NOW = LocalDateTime.of(2026, 11, 30, 10, 0);

    private final SemesterRepository semesterRepository = mock(SemesterRepository.class);
    private final CourseOfferingRepository courseOfferingRepository = mock(CourseOfferingRepository.class);
    private final RegistrationRepository registrationRepository = mock(RegistrationRepository.class);
    private final CourseRepository courseRepository = mock(CourseRepository.class);
    private final UserRepository userRepository = mock(UserRepository.class);
    private final SemesterService service = new SemesterService(semesterRepository, courseOfferingRepository,
            registrationRepository, courseRepository, userRepository, Clock.systemDefaultZone());

    private final Semester spring = new Semester("Spring 2027");
    // ENG 101 runs with exactly 3 students, FRE 150 (2) and LIN 101 (1) are cancelled, INT 230 has room.
    private final CourseOffering eng101 = offering("eng101", 3);
    private final CourseOffering fre150 = offering("fre150", 2);
    private final CourseOffering lin101 = offering("lin101", 1);
    private final CourseOffering int230 = offering("int230", 10);

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(spring, "id", "spring");
        spring.definePeriod(LocalDateTime.of(2026, 11, 23, 0, 0), LocalDateTime.of(2026, 12, 11, 23, 59));
        when(semesterRepository.findById("spring")).thenReturn(Optional.of(spring));
        when(semesterRepository.save(any())).thenAnswer(call -> call.getArgument(0));
        when(courseOfferingRepository.findBySemesterId("spring")).thenReturn(List.of(eng101, fre150, lin101, int230));
    }

    @Test
    void appliesTheMinimumOfThreeStudents() {
        when(registrationRepository.findBySemesterId("spring")).thenReturn(List.of());

        service.closeRegistration("spring");

        assertThat(eng101.getStatus()).isEqualTo(OfferingStatus.ACTIVE);
        assertThat(fre150.getStatus()).isEqualTo(OfferingStatus.CANCELLED);
        assertThat(lin101.getStatus()).isEqualTo(OfferingStatus.CANCELLED);
        assertThat(spring.getRegistrationPeriod().isClosed()).isTrue();
    }

    @Test
    void theNextAlternateWithASeatReplacesACancelledFirstChoice() {
        Registration ana = new Registration("ana", "spring");
        ana.addEnrollment("eng101", EnrollmentType.PRIMARY, NOW);
        ana.addEnrollment("fre150", EnrollmentType.PRIMARY, NOW);
        ana.addEnrollment("lin101", EnrollmentType.ALTERNATE, NOW);
        ana.addEnrollment("int230", EnrollmentType.ALTERNATE, NOW);
        when(registrationRepository.findBySemesterId("spring")).thenReturn(List.of(ana));

        service.closeRegistration("spring");

        Map<String, Enrollment> byOffering = byOffering(ana);
        assertThat(byOffering.get("eng101").getStatus()).isEqualTo(EnrollmentStatus.ACTIVE);
        assertThat(byOffering.get("fre150").getStatus()).isEqualTo(EnrollmentStatus.COURSE_CANCELLED);
        assertThat(byOffering.get("lin101").getStatus()).isEqualTo(EnrollmentStatus.COURSE_CANCELLED);
        assertThat(byOffering.get("int230").getType()).isEqualTo(EnrollmentType.PRIMARY);
        assertThat(byOffering.get("int230").isPromoted()).isTrue();
        assertThat(byOffering.get("int230").getStatus()).isEqualTo(EnrollmentStatus.ACTIVE);
        assertThat(int230.getEnrolledCount()).isEqualTo(11);
    }

    @Test
    void alternatesThatAreNotNeededAreDiscarded() {
        Registration marcus = new Registration("marcus", "spring");
        marcus.addEnrollment("eng101", EnrollmentType.PRIMARY, NOW);
        marcus.addEnrollment("int230", EnrollmentType.ALTERNATE, NOW);
        when(registrationRepository.findBySemesterId("spring")).thenReturn(List.of(marcus));

        service.closeRegistration("spring");

        assertThat(byOffering(marcus).get("int230").getStatus()).isEqualTo(EnrollmentStatus.DISCARDED);
        assertThat(int230.getEnrolledCount()).isEqualTo(10);
    }

    @Test
    void cannotCloseTwice() {
        when(registrationRepository.findBySemesterId("spring")).thenReturn(List.of());
        service.closeRegistration("spring");

        assertThatThrownBy(() -> service.closeRegistration("spring"))
                .isInstanceOf(BusinessRuleException.class)
                .hasMessage("Registration for Spring 2027 is already closed.");
    }

    private static Map<String, Enrollment> byOffering(Registration registration) {
        return registration.getEnrollments().stream()
                .collect(Collectors.toMap(Enrollment::getOfferingId, e -> e));
    }

    @Test
    void anOfferingNobodyChoseCanBeFixedOrRemoved() {
        when(courseOfferingRepository.findById("lin101")).thenReturn(Optional.of(lin101));
        when(courseOfferingRepository.save(any())).thenAnswer(call -> call.getArgument(0));
        when(courseRepository.findById("course-spa210")).thenReturn(Optional.of(new Course("SPA 210", "Spanish Conversation", 4)));
        when(userRepository.findById("p2")).thenReturn(Optional.of(new Professor("Rafael Ortega", "rafael.ortega", "hash", "Languages")));

        service.updateOffering("spring", "lin101", new OfferingRequest("course-spa210", "p2", " Tue/Thu 11:00 "));

        assertThat(lin101.getCourseId()).isEqualTo("course-spa210");
        assertThat(lin101.getProfessorId()).isEqualTo("p2");
        assertThat(lin101.getSchedule()).isEqualTo("Tue/Thu 11:00");

        service.removeOffering("spring", "lin101");
        verify(courseOfferingRepository).delete(lin101);
    }

    @Test
    void anOfferingStudentsChoseKeepsItsCourseAndStays() {
        when(courseOfferingRepository.findById("eng101")).thenReturn(Optional.of(eng101));
        when(registrationRepository.existsByEnrollmentsOfferingId("eng101")).thenReturn(true);

        assertThatThrownBy(() -> service.updateOffering("spring", "eng101", new OfferingRequest("course-spa210", "p1", "Mon/Wed 9:00")))
                .isInstanceOf(BusinessRuleException.class);
        assertThatThrownBy(() -> service.removeOffering("spring", "eng101"))
                .isInstanceOf(BusinessRuleException.class);
        verify(courseOfferingRepository, never()).delete(any());
    }

    @Test
    void theCurriculumIsFrozenAfterRegistrationCloses() {
        spring.closeRegistration();
        when(courseOfferingRepository.findById("lin101")).thenReturn(Optional.of(lin101));

        assertThatThrownBy(() -> service.removeOffering("spring", "lin101"))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void anOfferingFromAnotherSemesterIsNotFound() {
        when(courseOfferingRepository.findById("lin101")).thenReturn(Optional.of(lin101));
        Semester fall = new Semester("Fall 2027");
        ReflectionTestUtils.setField(fall, "id", "fall");
        when(semesterRepository.findById("fall")).thenReturn(Optional.of(fall));

        assertThatThrownBy(() -> service.removeOffering("fall", "lin101"))
                .isInstanceOf(NotFoundException.class);
    }

    private static CourseOffering offering(String id, int students) {
        CourseOffering offering = new CourseOffering("spring", "course-" + id, "p1", "Mon/Wed 9:00");
        ReflectionTestUtils.setField(offering, "id", id);
        ReflectionTestUtils.setField(offering, "enrolledCount", students);
        return offering;
    }
}
