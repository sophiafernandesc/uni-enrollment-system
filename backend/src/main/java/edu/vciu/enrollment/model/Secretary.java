package edu.vciu.enrollment.model;

import org.springframework.data.annotation.TypeAlias;

@TypeAlias("secretary")
public class Secretary extends User {

    protected Secretary() {
        super(null, null, null, Role.SECRETARY);
    }

    public Secretary(String name, String username, String passwordHash) {
        super(name, username, passwordHash, Role.SECRETARY);
    }
}
