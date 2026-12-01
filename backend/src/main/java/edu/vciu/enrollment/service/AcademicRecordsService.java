package edu.vciu.enrollment.service;

import edu.vciu.enrollment.dto.CourseRequest;
import edu.vciu.enrollment.dto.PersonRequest;
import edu.vciu.enrollment.dto.PersonUpdateRequest;
import edu.vciu.enrollment.dto.ProgramRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.exception.NotFoundException;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.util.Comparator;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/** UC08–UC11 — the secretary's office keeps programs, courses, professors and students. */
@Service
public class AcademicRecordsService {

    private final UserRepository userRepository;
    private final ProgramRepository programRepository;
    private final CourseRepository courseRepository;
    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;
    private final PasswordEncoder passwordEncoder;

    public AcademicRecordsService(UserRepository userRepository,
                                  ProgramRepository programRepository,
                                  CourseRepository courseRepository,
                                  CourseOfferingRepository courseOfferingRepository,
                                  RegistrationRepository registrationRepository,
                                  PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.programRepository = programRepository;
        this.courseRepository = courseRepository;
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /** UC10, UC11 — Manter professores e alunos. Every new person gets a login. */
    public User createPerson(PersonRequest request) {
        String username = freeUsername(request.username(), null);
        String hash = passwordEncoder.encode(request.password());
        User user = switch (request.role()) {
            case STUDENT -> {
                requireStudentDetails(request.registrationNumber(), request.programId());
                yield new Student(request.name().trim(), username, hash, request.registrationNumber().trim(), request.programId());
            }
            case PROFESSOR -> {
                requireDepartment(request.department());
                yield new Professor(request.name().trim(), username, hash, request.department().trim());
            }
            case SECRETARY -> throw new BusinessRuleException("New secretary accounts are created by the IT office.");
        };
        return userRepository.save(user);
    }

    /** UC10, UC11 — Changes a student's or professor's details. A blank password keeps the current one. */
    public User updatePerson(String userId, PersonUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("Person not found."));
        String username = freeUsername(request.username(), userId);
        switch (user) {
            case Student student -> {
                requireStudentDetails(request.registrationNumber(), request.programId());
                student.setRegistrationNumber(request.registrationNumber().trim());
                student.setProgramId(request.programId());
            }
            case Professor professor -> {
                requireDepartment(request.department());
                professor.setDepartment(request.department().trim());
            }
            default -> throw new BusinessRuleException("Secretary accounts are managed by the IT office.");
        }
        user.setName(request.name().trim());
        user.setUsername(username);
        if (!isBlank(request.password())) {
            user.setPasswordHash(passwordEncoder.encode(request.password()));
        }
        return userRepository.save(user);
    }

    /**
     * Removes a person the records no longer depend on. A professor who teaches in a curriculum or a
     * student with a registration stays, so no course loses its professor and no seat stays taken.
     */
    public void deletePerson(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("Person not found."));
        switch (user.getRole()) {
            case SECRETARY -> throw new BusinessRuleException("Secretary accounts are managed by the IT office.");
            case PROFESSOR -> {
                if (courseOfferingRepository.existsByProfessorId(userId)) {
                    throw new BusinessRuleException(user.getName() + " teaches courses in a semester curriculum and cannot be removed.");
                }
            }
            case STUDENT -> {
                if (registrationRepository.existsByStudentId(userId)) {
                    throw new BusinessRuleException(user.getName() + " has a course registration and cannot be removed.");
                }
            }
        }
        userRepository.delete(user);
    }

    public List<User> listByRole(Role role) {
        return userRepository.findAllByRole(role).stream().sorted(Comparator.comparing(User::getName)).toList();
    }

    /** UC08 — Manter cursos. */
    public Program createProgram(ProgramRequest request) {
        Program program = new Program(request.name().trim(), request.credits());
        addCourses(program, request.courseIds());
        return programRepository.save(program);
    }

    /** UC08 — Changes a program's name, credits and list of courses. */
    public Program updateProgram(String programId, ProgramRequest request) {
        Program program = programRepository.findById(programId)
                .orElseThrow(() -> new NotFoundException("Program not found."));
        program.setName(request.name().trim());
        program.setCredits(request.credits());
        program.getCourseIds().forEach(program::removeCourse);
        addCourses(program, request.courseIds());
        return programRepository.save(program);
    }

    /** A program can only be removed when no student belongs to it. */
    public void deleteProgram(String programId) {
        Program program = programRepository.findById(programId)
                .orElseThrow(() -> new NotFoundException("Program not found."));
        if (userRepository.existsByProgramId(programId)) {
            throw new BusinessRuleException("Students belong to " + program.getName() + ", so it cannot be removed.");
        }
        programRepository.delete(program);
    }

    public List<Program> listPrograms() {
        return programRepository.findAll().stream().sorted(Comparator.comparing(Program::getName)).toList();
    }

    /** UC09 — Manter disciplinas. */
    public Course createCourse(CourseRequest request) {
        String code = request.code().trim().toUpperCase();
        if (courseRepository.findByCode(code).isPresent()) {
            throw new BusinessRuleException("A course with code " + code + " already exists.");
        }
        return courseRepository.save(new Course(code, request.name().trim(), request.credits()));
    }

    /** UC09 — Changes a course's code, name and credits. Offerings and programs refer to it by id, so they follow. */
    public Course updateCourse(String courseId, CourseRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NotFoundException("Course not found."));
        String code = request.code().trim().toUpperCase();
        if (courseRepository.findByCode(code).filter(other -> !other.getId().equals(courseId)).isPresent()) {
            throw new BusinessRuleException("A course with code " + code + " already exists.");
        }
        course.setCode(code);
        course.setName(request.name().trim());
        course.setCredits(request.credits());
        return courseRepository.save(course);
    }

    /** A course offered in a curriculum stays; otherwise it is also taken out of every program. */
    public void deleteCourse(String courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NotFoundException("Course not found."));
        if (courseOfferingRepository.existsByCourseId(courseId)) {
            throw new BusinessRuleException(course.getCode() + " is offered in a semester curriculum and cannot be removed.");
        }
        List<Program> programs = programRepository.findByCourseIds(courseId);
        programs.forEach(program -> program.removeCourse(courseId));
        programRepository.saveAll(programs);
        courseRepository.delete(course);
    }

    public List<Course> listCourses() {
        return courseRepository.findAll().stream().sorted(Comparator.comparing(Course::getCode)).toList();
    }

    /** The username in lower case, provided nobody else (other than {@code userId}) has it. */
    private String freeUsername(String requested, String userId) {
        String username = requested.trim().toLowerCase();
        if (userRepository.findByUsername(username).filter(other -> !other.getId().equals(userId)).isPresent()) {
            throw new BusinessRuleException("The username " + username + " is already taken.");
        }
        return username;
    }

    private void requireStudentDetails(String registrationNumber, String programId) {
        if (isBlank(registrationNumber) || isBlank(programId)) {
            throw new BusinessRuleException("Students need a registration number and a program.");
        }
        programRepository.findById(programId)
                .orElseThrow(() -> new BusinessRuleException("Choose a program for the student."));
    }

    private static void requireDepartment(String department) {
        if (isBlank(department)) {
            throw new BusinessRuleException("Professors need a department.");
        }
    }

    private void addCourses(Program program, List<String> courseIds) {
        for (String courseId : courseIds) {
            courseRepository.findById(courseId)
                    .orElseThrow(() -> new BusinessRuleException("One of the selected courses does not exist."));
            program.addCourse(courseId);
        }
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
