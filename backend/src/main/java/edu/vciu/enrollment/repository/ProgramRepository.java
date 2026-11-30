package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Program;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProgramRepository extends MongoRepository<Program, String> {
}
