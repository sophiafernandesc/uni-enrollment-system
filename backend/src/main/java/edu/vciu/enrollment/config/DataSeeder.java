package edu.vciu.enrollment.config;

import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.EnrollmentType;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Registration;
import edu.vciu.enrollment.model.Secretary;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
import edu.vciu.enrollment.repository.RegistrationRepository;
import edu.vciu.enrollment.repository.SemesterRepository;
import edu.vciu.enrollment.repository.UserRepository;
import edu.vciu.enrollment.service.SemesterService;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Fills an empty database with the demo: the registrar's office, four professors, five students,
 * two programs, a closed Fall 2026 (the students' academic history) and Spring 2027 with eight
 * course offerings open for registration. Runs only when {@code app.seed.enabled=true} and the
 * users collection is empty.
 */
@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final ProgramRepository programRepository;
    private final CourseRepository courseRepository;
    private final SemesterRepository semesterRepository;
    private final CourseOfferingRepository courseOfferingRepository;
    private final RegistrationRepository registrationRepository;
    private final SemesterService semesterService;
    private final PasswordEncoder passwordEncoder;
    private final String demoPassword;

    public DataSeeder(UserRepository userRepository,
                      ProgramRepository programRepository,
                      CourseRepository courseRepository,
                      SemesterRepository semesterRepository,
                      CourseOfferingRepository courseOfferingRepository,
                      RegistrationRepository registrationRepository,
                      SemesterService semesterService,
                      PasswordEncoder passwordEncoder,
                      @Value("${app.seed.demo-password}") String demoPassword) {
        this.userRepository = userRepository;
        this.programRepository = programRepository;
        this.courseRepository = courseRepository;
        this.semesterRepository = semesterRepository;
        this.courseOfferingRepository = courseOfferingRepository;
        this.registrationRepository = registrationRepository;
        this.semesterService = semesterService;
        this.passwordEncoder = passwordEncoder;
        this.demoPassword = demoPassword;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }
        String hash = passwordEncoder.encode(demoPassword);

        Course eng101 = courseRepository.save(new Course("ENG 101", "English Composition I", 4));
        Course spa210 = courseRepository.save(new Course("SPA 210", "Spanish Conversation", 4));
        Course int230 = courseRepository.save(new Course("INT 230", "International Relations: The Caribbean", 4));
        Course fre150 = courseRepository.save(new Course("FRE 150", "French Culture & Cinema", 4));
        Course por120 = courseRepository.save(new Course("POR 120", "Portuguese for Business", 4));
        Course lin101 = courseRepository.save(new Course("LIN 101", "Introduction to Linguistics", 3));
        Course mkt240 = courseRepository.save(new Course("MKT 240", "Influencer Marketing & Personal Brand", 3));
        Course bus199 = courseRepository.save(new Course("BUS 199", "Business Ethics (elective)", 3));

        Program languages = new Program("B.A. International Languages", 120);
        List.of(eng101, spa210, fre150, por120, lin101, int230).forEach(c -> languages.addCourse(c.getId()));
        Program business = new Program("B.S. International Business", 124);
        List.of(eng101, por120, int230, mkt240, bus199).forEach(c -> business.addCourse(c.getId()));
        String languagesId = programRepository.save(languages).getId();
        String businessId = programRepository.save(business).getId();

        userRepository.save(new Secretary("Office of the Registrar", "registrar", hash));
        Professor whitlock = userRepository.save(new Professor("Dana Whitlock", "dana.whitlock", hash, "School of Languages & International Studies"));
        Professor ortega = userRepository.save(new Professor("Rafael Ortega", "rafael.ortega", hash, "School of Languages & International Studies"));
        Professor baptiste = userRepository.save(new Professor("Simone Baptiste", "simone.baptiste", hash, "School of Languages & International Studies"));
        Professor monroe = userRepository.save(new Professor("Chad Monroe", "chad.monroe", hash, "School of Business"));
        Student ana = userRepository.save(new Student("Ana Ribeiro", "ana.ribeiro", hash, "VC-24-0412", languagesId));
        Student marcus = userRepository.save(new Student("Marcus Delgado", "marcus.delgado", hash, "VC-24-0377", businessId));
        Student keisha = userRepository.save(new Student("Keisha Laurent", "keisha.laurent", hash, "VC-25-0102", languagesId));
        Student tommy = userRepository.save(new Student("Tommy Nguyen", "tommy.nguyen", hash, "VC-23-0888", businessId));
        Student sofia = userRepository.save(new Student("Sofia Castellanos", "sofia.castellanos", hash, "VC-25-0219", languagesId));

        // Fall 2026, already closed, so every student has an academic history. It is closed by
        // SemesterService with the real rules: LIN 101 (2 students) is cancelled and Ana's alternate
        // takes its place; Keisha dropped LIN 101 during registration; Marcus's alternate is not needed.
        Semester fall = new Semester("Fall 2026");
        fall.definePeriod(LocalDateTime.of(2026, 7, 27, 0, 0), LocalDateTime.of(2026, 8, 14, 23, 59));
        String fallId = semesterRepository.save(fall).getId();
        CourseOffering fallEng = new CourseOffering(fallId, eng101.getId(), whitlock.getId(), "Mon/Wed 9:00");
        CourseOffering fallSpa = new CourseOffering(fallId, spa210.getId(), ortega.getId(), "Tue/Thu 10:30");
        CourseOffering fallPor = new CourseOffering(fallId, por120.getId(), ortega.getId(), "Tue/Thu 8:00");
        CourseOffering fallInt = new CourseOffering(fallId, int230.getId(), baptiste.getId(), "Mon/Wed 13:00");
        CourseOffering fallBus = new CourseOffering(fallId, bus199.getId(), monroe.getId(), "Fri 14:00");
        CourseOffering fallLin = new CourseOffering(fallId, lin101.getId(), baptiste.getId(), "Wed 15:00");
        List<CourseOffering> fallOfferings = courseOfferingRepository.saveAll(List.of(fallEng, fallSpa, fallPor, fallInt, fallBus, fallLin));

        LocalDateTime registered = LocalDateTime.of(2026, 7, 28, 10, 0);
        Registration keishaFall = registration(keisha, fallId, registered, List.of(fallEng, fallSpa, fallPor, fallLin), List.of());
        keishaFall.cancelEnrollment(fallLin.getId(), LocalDateTime.of(2026, 8, 3, 16, 20));
        keishaFall.addEnrollment(fallInt.getId(), EnrollmentType.PRIMARY, LocalDateTime.of(2026, 8, 3, 16, 25));
        List<Registration> fallRegistrations = List.of(
                registration(ana, fallId, registered, List.of(fallEng, fallSpa, fallPor, fallLin), List.of(fallInt)),
                keishaFall,
                registration(sofia, fallId, registered, List.of(fallEng, fallSpa, fallPor, fallBus), List.of(fallLin)),
                registration(marcus, fallId, registered, List.of(fallEng, fallPor, fallInt, fallBus), List.of(fallSpa)),
                registration(tommy, fallId, registered, List.of(fallSpa, fallInt, fallBus, fallLin), List.of()));
        for (Registration registration : fallRegistrations) {
            registration.activeOfferingIds(EnrollmentType.PRIMARY).forEach(id -> fallOfferings.stream()
                    .filter(offering -> offering.getId().equals(id))
                    .forEach(CourseOffering::takeSeat));
        }
        courseOfferingRepository.saveAll(fallOfferings);
        registrationRepository.saveAll(fallRegistrations);
        semesterService.closeRegistration(fallId);

        Semester spring = new Semester("Spring 2027");
        spring.definePeriod(LocalDateTime.of(2026, 11, 23, 0, 0), LocalDateTime.of(2026, 12, 11, 23, 59));
        String semesterId = semesterRepository.save(spring).getId();

        courseOfferingRepository.saveAll(List.of(
                new CourseOffering(semesterId, eng101.getId(), whitlock.getId(), "Mon/Wed 9:00"),
                new CourseOffering(semesterId, spa210.getId(), ortega.getId(), "Tue/Thu 10:30"),
                new CourseOffering(semesterId, int230.getId(), baptiste.getId(), "Mon/Wed 13:00"),
                new CourseOffering(semesterId, fre150.getId(), whitlock.getId(), "Fri 9:00"),
                new CourseOffering(semesterId, por120.getId(), ortega.getId(), "Tue/Thu 8:00"),
                new CourseOffering(semesterId, lin101.getId(), baptiste.getId(), "Wed 15:00"),
                new CourseOffering(semesterId, mkt240.getId(), monroe.getId(), "Thu 19:00"),
                new CourseOffering(semesterId, bus199.getId(), monroe.getId(), "Fri 14:00")));

        log.info("Demo data loaded: Fall 2026 (closed) and Spring 2027, 10 users, 14 course offerings.");
    }

    /** A confirmed registration with the given first choices and alternates. */
    private static Registration registration(Student student, String semesterId, LocalDateTime at,
                                             List<CourseOffering> firstChoices, List<CourseOffering> alternates) {
        Registration registration = new Registration(student.getId(), semesterId);
        firstChoices.forEach(offering -> registration.addEnrollment(offering.getId(), EnrollmentType.PRIMARY, at));
        alternates.forEach(offering -> registration.addEnrollment(offering.getId(), EnrollmentType.ALTERNATE, at));
        registration.confirm(at);
        return registration;
    }
}
