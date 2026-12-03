package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.CourseOffering;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CourseOfferingRepository extends MongoRepository<CourseOffering, String> {

    List<CourseOffering> findBySemesterId(String semesterId);

    List<CourseOffering> findByProfessorIdAndSemesterId(String professorId, String semesterId);

    boolean existsByProfessorId(String professorId);

    boolean existsByCourseId(String courseId);
}
