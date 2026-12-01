package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByUsername(String username);

    List<User> findAllByRole(Role role);

    /** Whether any student belongs to the program ({@code programId} only exists on students). */
    @Query(value = "{ 'programId': ?0 }", exists = true)
    boolean existsByProgramId(String programId);
}
