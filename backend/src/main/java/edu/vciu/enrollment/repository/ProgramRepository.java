package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Program;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProgramRepository extends MongoRepository<Program, String> {

    /** Programs whose course list includes the course. */
    List<Program> findByCourseIds(String courseId);
}
