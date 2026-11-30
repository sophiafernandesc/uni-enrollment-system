package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Semester;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface SemesterRepository extends MongoRepository<Semester, String> {
}
