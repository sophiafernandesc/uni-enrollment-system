package edu.vciu.enrollment.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Secretary;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

class AcademicRecordsServiceTest {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final ProgramRepository programRepository = mock(ProgramRepository.class);
    private final CourseRepository courseRepository = mock(CourseRepository.class);
    private final CourseOfferingRepository courseOfferingRepository = mock(CourseOfferingRepository.class);
    private final RegistrationRepository registrationRepository = mock(RegistrationRepository.class);

    private final AcademicRecordsService service = new AcademicRecordsService(userRepository, programRepository,
            courseRepository, courseOfferingRepository, registrationRepository, mock(PasswordEncoder.class));

    @Test
    void aStudentWithARegistrationIsNotRemoved() {
        when(userRepository.findById("ana")).thenReturn(Optional.of(new Student("Ana Ribeiro", "ana.ribeiro", "hash", "VC-24-0412", "lang")));
        when(registrationRepository.existsByStudentId("ana")).thenReturn(true);

        assertThatThrownBy(() -> service.deletePerson("ana")).isInstanceOf(BusinessRuleException.class);
        verify(userRepository, never()).delete(any());
    }

    @Test
    void aProfessorWhoTeachesIsNotRemoved() {
        when(userRepository.findById("dana")).thenReturn(Optional.of(new Professor("Dana Whitlock", "dana.whitlock", "hash", "Languages")));
        when(courseOfferingRepository.existsByProfessorId("dana")).thenReturn(true);

        assertThatThrownBy(() -> service.deletePerson("dana")).isInstanceOf(BusinessRuleException.class);
        verify(userRepository, never()).delete(any());
    }

    @Test
    void secretaryAccountsAreNotRemoved() {
        when(userRepository.findById("registrar")).thenReturn(Optional.of(new Secretary("Registrar", "registrar", "hash")));

        assertThatThrownBy(() -> service.deletePerson("registrar")).isInstanceOf(BusinessRuleException.class);
        verify(userRepository, never()).delete(any());
    }

    @Test
    void aStudentWithoutARegistrationIsRemoved() {
        Student student = new Student("Tommy Nguyen", "tommy.nguyen", "hash", "VC-23-0888", "biz");
        when(userRepository.findById("tommy")).thenReturn(Optional.of(student));

        service.deletePerson("tommy");

        verify(userRepository).delete(student);
    }

    @Test
    void removingAnUnknownPersonIsNotFound() {
        when(userRepository.findById("ghost")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.deletePerson("ghost")).isInstanceOf(NotFoundException.class);
    }

    @Test
    void aProgramWithStudentsIsNotRemoved() {
        when(programRepository.findById("lang")).thenReturn(Optional.of(new Program("International Studies", 3000)));
        when(userRepository.existsByProgramId("lang")).thenReturn(true);

        assertThatThrownBy(() -> service.deleteProgram("lang")).isInstanceOf(BusinessRuleException.class);
        verify(programRepository, never()).delete(any());
    }

    @Test
    void aCourseInACurriculumIsNotRemoved() {
        when(courseRepository.findById("eng")).thenReturn(Optional.of(new Course("ENG 101", "Academic English", 4)));
        when(courseOfferingRepository.existsByCourseId("eng")).thenReturn(true);

        assertThatThrownBy(() -> service.deleteCourse("eng")).isInstanceOf(BusinessRuleException.class);
        verify(courseRepository, never()).delete(any());
    }

    @Test
    void removingACourseTakesItOutOfItsPrograms() {
        Course course = new Course("LIN 101", "Introduction to Linguistics", 4);
        Program program = new Program("International Studies", 3000);
        ReflectionTestUtils.setField(program, "id", "lang");
        program.addCourse("lin");
        program.addCourse("eng");
        when(courseRepository.findById("lin")).thenReturn(Optional.of(course));
        when(programRepository.findByCourseIds("lin")).thenReturn(List.of(program));

        service.deleteCourse("lin");

        assertThat(program.getCourseIds()).containsExactly("eng");
        verify(programRepository).saveAll(List.of(program));
        verify(courseRepository).delete(course);
    }
}
