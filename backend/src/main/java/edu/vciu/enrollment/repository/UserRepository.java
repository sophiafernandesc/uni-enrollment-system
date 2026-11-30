package edu.vciu.enrollment.repository;

import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByUsername(String username);

    List<User> findAllByRole(Role role);
}
