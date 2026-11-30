package edu.vciu.enrollment.model;

import org.springframework.data.annotation.TypeAlias;

@TypeAlias("professor")
public class Professor extends User {

    private String department;

    protected Professor() {
        super(null, null, null, Role.PROFESSOR);
    }

    public Professor(String name, String username, String passwordHash, String department) {
        super(name, username, passwordHash, Role.PROFESSOR);
        this.department = department;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
