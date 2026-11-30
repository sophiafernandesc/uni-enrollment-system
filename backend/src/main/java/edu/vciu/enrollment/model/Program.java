package edu.vciu.enrollment.model;

import java.util.ArrayList;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/** Degree program ("curso"): a name, a number of credits and the courses it is made of. */
@Document(collection = "programs")
public class Program {

    @Id
    private String id;
    private String name;
    private int credits;
    private List<String> courseIds = new ArrayList<>();

    protected Program() {
    }

    public Program(String name, int credits) {
        this.name = name;
        this.credits = credits;
    }

    public void addCourse(String courseId) {
        if (!courseIds.contains(courseId)) {
            courseIds.add(courseId);
        }
    }

    public void removeCourse(String courseId) {
        courseIds.remove(courseId);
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

    public int getCredits() {
        return credits;
    }

    public void setCredits(int credits) {
        this.credits = credits;
    }

    public List<String> getCourseIds() {
        return List.copyOf(courseIds);
    }
}
