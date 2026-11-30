package edu.vciu.enrollment.service;

import edu.vciu.enrollment.dto.CourseRequest;
import edu.vciu.enrollment.dto.PersonRequest;
import edu.vciu.enrollment.dto.ProgramRequest;
import edu.vciu.enrollment.exception.BusinessRuleException;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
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
    private final PasswordEncoder passwordEncoder;

    public AcademicRecordsService(UserRepository userRepository,
                                  ProgramRepository programRepository,
                                  CourseRepository courseRepository,
                                  PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.programRepository = programRepository;
        this.courseRepository = courseRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /** UC10, UC11 — Manter professores e alunos. Every new person gets a login. */
    public User createPerson(PersonRequest request) {
        String username = request.username().trim().toLowerCase();
        if (userRepository.findByUsername(username).isPresent()) {
            throw new BusinessRuleException("The username " + username + " is already taken.");
        }
        String hash = passwordEncoder.encode(request.password());
        User user = switch (request.role()) {
            case STUDENT -> {
                if (isBlank(request.registrationNumber()) || isBlank(request.programId())) {
                    throw new BusinessRuleException("Students need a registration number and a program.");
                }
                programRepository.findById(request.programId())
                        .orElseThrow(() -> new BusinessRuleException("Choose a program for the student."));
                yield new Student(request.name().trim(), username, hash, request.registrationNumber().trim(), request.programId());
            }
            case PROFESSOR -> {
                if (isBlank(request.department())) {
                    throw new BusinessRuleException("Professors need a department.");
                }
                yield new Professor(request.name().trim(), username, hash, request.department().trim());
            }
            case SECRETARY -> throw new BusinessRuleException("New secretary accounts are created by the IT office.");
        };
        return userRepository.save(user);
    }

    public void deletePerson(String userId) {
        userRepository.deleteById(userId);
    }

    public List<User> listByRole(Role role) {
        return userRepository.findAllByRole(role).stream().sorted(Comparator.comparing(User::getName)).toList();
    }

    /** UC08 — Manter cursos. */
    public Program createProgram(ProgramRequest request) {
        Program program = new Program(request.name().trim(), request.credits());
        for (String courseId : request.courseIds()) {
            courseRepository.findById(courseId)
                    .orElseThrow(() -> new BusinessRuleException("One of the selected courses does not exist."));
            program.addCourse(courseId);
        }
        return programRepository.save(program);
    }

    public void deleteProgram(String programId) {
        programRepository.deleteById(programId);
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

    public void deleteCourse(String courseId) {
        courseRepository.deleteById(courseId);
    }

    public List<Course> listCourses() {
        return courseRepository.findAll().stream().sorted(Comparator.comparing(Course::getCode)).toList();
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
