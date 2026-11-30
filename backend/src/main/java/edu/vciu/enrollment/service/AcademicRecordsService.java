package edu.vciu.enrollment.service;

import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;

/** UC08–UC11 — the secretary's office keeps programs, courses, professors and students. */
@Service
public class AcademicRecordsService {

    private final UserRepository userRepository;
    private final ProgramRepository programRepository;
    private final CourseRepository courseRepository;

    public AcademicRecordsService(UserRepository userRepository,
                                  ProgramRepository programRepository,
                                  CourseRepository courseRepository) {
        this.userRepository = userRepository;
        this.programRepository = programRepository;
        this.courseRepository = courseRepository;
    }

    /** UC10, UC11 — Manter professores e alunos. */
    public User savePerson(User user) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    public void deletePerson(String userId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    public List<User> listByRole(Role role) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC08 — Manter cursos. */
    public Program saveProgram(Program program) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    public void deleteProgram(String programId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC09 — Manter disciplinas. */
    public Course saveCourse(Course course) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    public void deleteCourse(String courseId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }
}
