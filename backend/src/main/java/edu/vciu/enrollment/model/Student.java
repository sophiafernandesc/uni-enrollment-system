package edu.vciu.enrollment.model;

import org.springframework.data.annotation.TypeAlias;

@TypeAlias("student")
public class Student extends User {

    private String registrationNumber;
    private String programId;

    protected Student() {
        super(null, null, null, Role.STUDENT);
    }

    public Student(String name, String username, String passwordHash, String registrationNumber, String programId) {
        super(name, username, passwordHash, Role.STUDENT);
        this.registrationNumber = registrationNumber;
        this.programId = programId;
    }

    public String getRegistrationNumber() {
        return registrationNumber;
    }

    public void setRegistrationNumber(String registrationNumber) {
        this.registrationNumber = registrationNumber;
    }

    public String getProgramId() {
        return programId;
    }

    public void setProgramId(String programId) {
        this.programId = programId;
    }
}
