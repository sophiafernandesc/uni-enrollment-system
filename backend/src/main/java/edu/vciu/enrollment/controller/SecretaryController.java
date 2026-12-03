package edu.vciu.enrollment.controller;

import edu.vciu.enrollment.dto.CourseRequest;
import edu.vciu.enrollment.dto.OfferingRequest;
import edu.vciu.enrollment.dto.OfferingView;
import edu.vciu.enrollment.dto.PeriodRequest;
import edu.vciu.enrollment.dto.PersonRequest;
import edu.vciu.enrollment.dto.PersonUpdateRequest;
import edu.vciu.enrollment.dto.ProgramRequest;
import edu.vciu.enrollment.dto.SemesterRequest;
import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Role;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.model.User;
import edu.vciu.enrollment.service.AcademicRecordsService;
import edu.vciu.enrollment.service.CourseOfferingService;
import edu.vciu.enrollment.service.SemesterService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/secretary")
public class SecretaryController {

    private final AcademicRecordsService academicRecordsService;
    private final SemesterService semesterService;
    private final CourseOfferingService courseOfferingService;

    public SecretaryController(AcademicRecordsService academicRecordsService,
                               SemesterService semesterService,
                               CourseOfferingService courseOfferingService) {
        this.academicRecordsService = academicRecordsService;
        this.semesterService = semesterService;
        this.courseOfferingService = courseOfferingService;
    }

    @GetMapping("/programs")
    public List<Program> listPrograms() {
        return academicRecordsService.listPrograms();
    }

    @PostMapping("/programs")
    @ResponseStatus(HttpStatus.CREATED)
    public Program createProgram(@Valid @RequestBody ProgramRequest request) {
        return academicRecordsService.createProgram(request);
    }

    @PutMapping("/programs/{programId}")
    public Program updateProgram(@PathVariable String programId, @Valid @RequestBody ProgramRequest request) {
        return academicRecordsService.updateProgram(programId, request);
    }

    @DeleteMapping("/programs/{programId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProgram(@PathVariable String programId) {
        academicRecordsService.deleteProgram(programId);
    }

    @GetMapping("/courses")
    public List<Course> listCourses() {
        return academicRecordsService.listCourses();
    }

    @PostMapping("/courses")
    @ResponseStatus(HttpStatus.CREATED)
    public Course createCourse(@Valid @RequestBody CourseRequest request) {
        return academicRecordsService.createCourse(request);
    }

    @PutMapping("/courses/{courseId}")
    public Course updateCourse(@PathVariable String courseId, @Valid @RequestBody CourseRequest request) {
        return academicRecordsService.updateCourse(courseId, request);
    }

    @DeleteMapping("/courses/{courseId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCourse(@PathVariable String courseId) {
        academicRecordsService.deleteCourse(courseId);
    }

    @GetMapping("/people")
    public List<User> listPeople(@RequestParam Role role) {
        return academicRecordsService.listByRole(role);
    }

    @PostMapping("/people")
    @ResponseStatus(HttpStatus.CREATED)
    public User createPerson(@Valid @RequestBody PersonRequest request) {
        return academicRecordsService.createPerson(request);
    }

    @PutMapping("/people/{userId}")
    public User updatePerson(@PathVariable String userId, @Valid @RequestBody PersonUpdateRequest request) {
        return academicRecordsService.updatePerson(userId, request);
    }

    @DeleteMapping("/people/{userId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePerson(@PathVariable String userId) {
        academicRecordsService.deletePerson(userId);
    }

    @GetMapping("/semesters")
    public List<Semester> listSemesters() {
        return semesterService.listAll();
    }

    @PostMapping("/semesters")
    @ResponseStatus(HttpStatus.CREATED)
    public Semester createSemester(@Valid @RequestBody SemesterRequest request) {
        return semesterService.create(request.name());
    }

    @GetMapping("/semesters/{semesterId}/offerings")
    public List<OfferingView> listOfferings(@PathVariable String semesterId) {
        return courseOfferingService.toViews(courseOfferingService.listBySemester(semesterId));
    }

    @PostMapping("/semesters/{semesterId}/offerings")
    @ResponseStatus(HttpStatus.CREATED)
    public List<OfferingView> generateCurriculum(@PathVariable String semesterId,
                                                 @Valid @RequestBody List<@Valid OfferingRequest> offerings) {
        return courseOfferingService.toViews(semesterService.generateCurriculum(semesterId, offerings));
    }

    @PutMapping("/semesters/{semesterId}/offerings/{offeringId}")
    public OfferingView updateOffering(@PathVariable String semesterId, @PathVariable String offeringId,
                                       @Valid @RequestBody OfferingRequest request) {
        return courseOfferingService.toViews(List.of(semesterService.updateOffering(semesterId, offeringId, request))).getFirst();
    }

    @DeleteMapping("/semesters/{semesterId}/offerings/{offeringId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeOffering(@PathVariable String semesterId, @PathVariable String offeringId) {
        semesterService.removeOffering(semesterId, offeringId);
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
