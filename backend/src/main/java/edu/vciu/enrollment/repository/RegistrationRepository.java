package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Registration;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RegistrationRepository extends MongoRepository<Registration, String> {

    Optional<Registration> findByStudentIdAndSemesterId(String studentId, String semesterId);

    List<Registration> findBySemesterId(String semesterId);

    List<Registration> findByStudentId(String studentId);

    List<Registration> findByEnrollmentsOfferingId(String offeringId);

    boolean existsByStudentId(String studentId);

    boolean existsByEnrollmentsOfferingId(String offeringId);
}
