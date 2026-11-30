package edu.vciu.enrollment.service;

import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.SemesterRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SemesterService {

    private final SemesterRepository semesterRepository;
    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;

    public SemesterService(SemesterRepository semesterRepository,
                           CourseOfferingRepository courseOfferingRepository,
                           RegistrationRepository registrationRepository) {
        this.semesterRepository = semesterRepository;
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
    }

    public Semester create(String name) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** The semester students are registering for. */
    public Semester findCurrent() {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC07 — Gerar currículo do semestre: the course offerings and who teaches each one. */
    public List<CourseOffering> generateCurriculum(String semesterId, List<CourseOffering> offerings) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /** UC12 — Definir período de matrículas. */
    public Semester definePeriod(String semesterId, LocalDateTime start, LocalDateTime end) {
        throw new UnsupportedOperationException("Not implemented yet");
    }

    /**
     * UC13 — Encerrar período de matrículas. Courses with at least 3 students become active and
     * the rest are cancelled; alternates replace cancelled first choices in the order chosen.
     */
    public Semester closeRegistration(String semesterId) {
        throw new UnsupportedOperationException("Not implemented yet");
    }
}
