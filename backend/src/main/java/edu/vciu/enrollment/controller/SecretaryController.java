package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.PeriodRequest;
import edu.vciu.enrollment.dto.SemesterRequest;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.service.AcademicRecordsService;
import edu.vciu.enrollment.service.SemesterService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/secretary")
public class SecretaryController {

    private final AcademicRecordsService academicRecordsService;
    private final SemesterService semesterService;

    public SecretaryController(AcademicRecordsService academicRecordsService, SemesterService semesterService) {
        this.academicRecordsService = academicRecordsService;
        this.semesterService = semesterService;
    }

    @PostMapping("/programs")
    public Program saveProgram(@RequestBody Program program) {
        return academicRecordsService.saveProgram(program);
    }

    @PostMapping("/courses")
    public Course saveCourse(@RequestBody Course course) {
        return academicRecordsService.saveCourse(course);
    }

    @PostMapping("/students")
    public User saveStudent(@RequestBody Student student) {
        return academicRecordsService.savePerson(student);
    }

    @PostMapping("/professors")
    public User saveProfessor(@RequestBody Professor professor) {
        return academicRecordsService.savePerson(professor);
    }

    @PostMapping("/semesters")
    public Semester createSemester(@Valid @RequestBody SemesterRequest request) {
        return semesterService.create(request.name());
    }

    @PostMapping("/semesters/{semesterId}/curriculum")
    public List<CourseOffering> generateCurriculum(@PathVariable String semesterId,
                                                   @RequestBody List<CourseOffering> offerings) {
        return semesterService.generateCurriculum(semesterId, offerings);
    }

    @PutMapping("/semesters/{semesterId}/registration-period")
    public Semester definePeriod(@PathVariable String semesterId, @Valid @RequestBody PeriodRequest request) {
        return semesterService.definePeriod(semesterId, request.start(), request.end());
    }

    @PostMapping("/semesters/{semesterId}/close-registration")
    public Semester closeRegistration(@PathVariable String semesterId) {
        return semesterService.closeRegistration(semesterId);
    }
}
