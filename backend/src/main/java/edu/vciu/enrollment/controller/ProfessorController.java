package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.service.CourseOfferingService;
import edu.vciu.enrollment.service.SemesterService;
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
    private final SemesterService semesterService;

    public ProfessorController(CourseOfferingService courseOfferingService, SemesterService semesterService) {
        this.courseOfferingService = courseOfferingService;
        this.semesterService = semesterService;
    }

    /** The courses the signed-in professor teaches in the current semester. */
    @GetMapping("/offerings")
    public List<OfferingView> myOfferings(Authentication auth) {
        String semesterId = semesterService.findCurrent().getId();
        return courseOfferingService.toViews(courseOfferingService.listByProfessor(auth.getName(), semesterId));
    }

    @GetMapping("/offerings/{offeringId}/students")
    public List<Student> students(Authentication auth, @PathVariable String offeringId) {
        return courseOfferingService.listStudents(offeringId, auth.getName());
    }
}
