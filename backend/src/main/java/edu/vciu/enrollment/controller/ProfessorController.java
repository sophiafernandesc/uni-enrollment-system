package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.service.CourseOfferingService;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/professor")
public class ProfessorController {

    private final CourseOfferingService courseOfferingService;

    public ProfessorController(CourseOfferingService courseOfferingService) {
        this.courseOfferingService = courseOfferingService;
    }

    @GetMapping("/offerings")
    public List<OfferingView> myOfferings(Authentication auth) {
        return courseOfferingService.toViews(courseOfferingService.listByProfessor(auth.getName()));
    }

    @GetMapping("/offerings/{offeringId}/students")
    public List<Student> students(Authentication auth, @PathVariable String offeringId) {
        return courseOfferingService.listStudents(offeringId, auth.getName());
    }
}
