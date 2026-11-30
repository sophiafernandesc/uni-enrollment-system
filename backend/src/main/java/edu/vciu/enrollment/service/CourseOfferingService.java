package edu.vciu.enrollment.service;

import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.UserRepository;
import java.util.List;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Service;

@Service
public class CourseOfferingService {

    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final MongoTemplate mongoTemplate;

    public CourseOfferingService(CourseOfferingRepository courseOfferingRepository,
                                 RegistrationRepository registrationRepository,
                                 UserRepository userRepository,
                                 MongoTemplate mongoTemplate) {
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
        this.userRepository = userRepository;
        this.mongoTemplate = mongoTemplate;
    }

    /** UC02 — Consultar disciplinas ofertadas. */
    public List<CourseOffering> listBySemester(String semesterId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC06 — Courses taught by the professor. */
    public List<CourseOffering> listByProfessor(String professorId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC06 — Consultar alunos matriculados. Only the professor who teaches the course may see it. */
    public List<Student> listStudents(String offeringId, String professorId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /**
     * Takes one seat with an atomic increment conditioned on {@code enrolledCount < 60}, so two
     * students cannot take the last seat at the same time. Returns false when the course is full.
     */
    public boolean reserveSeat(String offeringId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** Gives a seat back after a cancellation. */
    public void releaseSeat(String offeringId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }
}
