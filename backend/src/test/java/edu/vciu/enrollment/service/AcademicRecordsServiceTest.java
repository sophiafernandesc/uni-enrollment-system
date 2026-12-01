package edu.vciu.enrollment.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import edu.vciu.enrollment.dto.CourseRequest;
import edu.vciu.enrollment.dto.PersonUpdateRequest;
import edu.vciu.enrollment.dto.ProgramRequest;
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

    private final PasswordEncoder passwordEncoder = mock(PasswordEncoder.class);

    private final AcademicRecordsService service = new AcademicRecordsService(userRepository, programRepository,
            courseRepository, courseOfferingRepository, registrationRepository, passwordEncoder);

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

    @Test
    void editingAStudentKeepsThePasswordWhenNoneIsGiven() {
        Student ana = student("ana", "ana.ribeiro");
        when(userRepository.findById("ana")).thenReturn(Optional.of(ana));
        when(userRepository.findByUsername("ana.r")).thenReturn(Optional.empty());
        when(programRepository.findById("biz")).thenReturn(Optional.of(new Program("B.B.A. International Business", 3000)));
        when(userRepository.save(any())).thenAnswer(call -> call.getArgument(0));

        service.updatePerson("ana", new PersonUpdateRequest(" Ana R. Ribeiro ", "Ana.R", null, "VC-24-0413", "biz", null));

        assertThat(ana.getName()).isEqualTo("Ana R. Ribeiro");
        assertThat(ana.getUsername()).isEqualTo("ana.r");
        assertThat(ana.getRegistrationNumber()).isEqualTo("VC-24-0413");
        assertThat(ana.getProgramId()).isEqualTo("biz");
        assertThat(ana.getPasswordHash()).isEqualTo("hash");
        verify(passwordEncoder, never()).encode(any());
    }

    @Test
    void editingAProfessorCanResetThePassword() {
        Professor dana = new Professor("Dana Whitlock", "dana.whitlock", "hash", "Languages");
        ReflectionTestUtils.setField(dana, "id", "dana");
        when(userRepository.findById("dana")).thenReturn(Optional.of(dana));
        when(userRepository.findByUsername("dana.whitlock")).thenReturn(Optional.of(dana));
        when(passwordEncoder.encode("new-password")).thenReturn("new-hash");
        when(userRepository.save(any())).thenAnswer(call -> call.getArgument(0));

        service.updatePerson("dana", new PersonUpdateRequest("Dana Whitlock", "dana.whitlock", "new-password", null, null, "School of Communication"));

        assertThat(dana.getDepartment()).isEqualTo("School of Communication");
        assertThat(dana.getPasswordHash()).isEqualTo("new-hash");
    }

    @Test
    void aUsernameTakenBySomeoneElseIsRefused() {
        when(userRepository.findById("ana")).thenReturn(Optional.of(student("ana", "ana.ribeiro")));
        when(userRepository.findByUsername("marcus.delgado")).thenReturn(Optional.of(student("marcus", "marcus.delgado")));

        assertThatThrownBy(() -> service.updatePerson("ana",
                new PersonUpdateRequest("Ana Ribeiro", "marcus.delgado", null, "VC-24-0412", "lang", null)))
                .isInstanceOf(BusinessRuleException.class);
        verify(userRepository, never()).save(any());
    }

    @Test
    void secretaryAccountsAreNotEdited() {
        when(userRepository.findById("registrar")).thenReturn(Optional.of(new Secretary("Registrar", "registrar", "hash")));

        assertThatThrownBy(() -> service.updatePerson("registrar",
                new PersonUpdateRequest("Registrar", "registrar", null, null, null, null)))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void aCourseKeepsItsOwnCodeButCannotTakeAnother() {
        Course eng = course("eng", "ENG 101");
        when(courseRepository.findById("eng")).thenReturn(Optional.of(eng));
        when(courseRepository.findByCode("ENG 101")).thenReturn(Optional.of(eng));
        when(courseRepository.findByCode("SPA 210")).thenReturn(Optional.of(course("spa", "SPA 210")));
        when(courseRepository.save(any())).thenAnswer(call -> call.getArgument(0));

        service.updateCourse("eng", new CourseRequest("eng 101", "Academic English II", 3));
        assertThat(eng.getName()).isEqualTo("Academic English II");
        assertThat(eng.getCredits()).isEqualTo(3);

        assertThatThrownBy(() -> service.updateCourse("eng", new CourseRequest("SPA 210", "Academic English", 4)))
                .isInstanceOf(BusinessRuleException.class);
    }

    @Test
    void editingAProgramReplacesItsCourses() {
        Program program = new Program("International Studies", 3000);
        program.addCourse("eng");
        program.addCourse("lin");
        when(programRepository.findById("lang")).thenReturn(Optional.of(program));
        when(courseRepository.findById(any())).thenAnswer(call -> Optional.of(course(call.getArgument(0), "X")));
        when(programRepository.save(any())).thenAnswer(call -> call.getArgument(0));

        service.updateProgram("lang", new ProgramRequest("B.A. International Studies", 3200, List.of("lin", "spa")));

        assertThat(program.getName()).isEqualTo("B.A. International Studies");
        assertThat(program.getCredits()).isEqualTo(3200);
        assertThat(program.getCourseIds()).containsExactly("lin", "spa");
    }

    private static Student student(String id, String username) {
        Student student = new Student("Student " + id, username, "hash", "VC-24-0412", "lang");
        ReflectionTestUtils.setField(student, "id", id);
        return student;
    }

    private static Course course(String id, String code) {
        Course course = new Course(code, "Course " + code, 4);
        ReflectionTestUtils.setField(course, "id", id);
        return course;
    }
}
