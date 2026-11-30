package edu.vciu.enrollment.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * Any person who signs in to the portal. Students, professors and the
 * secretary's office share the {@code users} collection.
 */
@Document(collection = "users")
public abstract class User {

    @Id
    private String id;
    private String name;
    @Indexed(unique = true)
    private String username;
    @JsonIgnore
    private String passwordHash;
    private Role role;

    protected User() {
    }

    protected User(String name, String username, String passwordHash, Role role) {
        this.name = name;
        this.username = username;
        this.passwordHash = passwordHash;
        this.role = role;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public Role getRole() {
        return role;
    }
}
