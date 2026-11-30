package edu.vciu.enrollment.config;

import edu.vciu.enrollment.model.Course;
import edu.vciu.enrollment.model.CourseOffering;
import edu.vciu.enrollment.model.Professor;
import edu.vciu.enrollment.model.Program;
import edu.vciu.enrollment.model.Secretary;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.repository.CourseOfferingRepository;
import edu.vciu.enrollment.repository.CourseRepository;
import edu.vciu.enrollment.repository.ProgramRepository;
import edu.vciu.enrollment.repository.SemesterRepository;
import edu.vciu.enrollment.repository.UserRepository;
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
 * Fills an empty database with the Spring 2027 demo: the registrar's office, four
 * professors, five students, two programs and eight course offerings. Runs only when
 * {@code app.seed.enabled=true} and the users collection is empty.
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
    private final PasswordEncoder passwordEncoder;
    private final String demoPassword;

    public DataSeeder(UserRepository userRepository,
                      ProgramRepository programRepository,
                      CourseRepository courseRepository,
                      SemesterRepository semesterRepository,
                      CourseOfferingRepository courseOfferingRepository,
                      PasswordEncoder passwordEncoder,
                      @Value("${app.seed.demo-password}") String demoPassword) {
        this.userRepository = userRepository;
        this.programRepository = programRepository;
        this.courseRepository = courseRepository;
        this.semesterRepository = semesterRepository;
        this.courseOfferingRepository = courseOfferingRepository;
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
        userRepository.saveAll(List.of(
                new Student("Ana Ribeiro", "ana.ribeiro", hash, "VC-24-0412", languagesId),
                new Student("Marcus Delgado", "marcus.delgado", hash, "VC-24-0377", businessId),
                new Student("Keisha Laurent", "keisha.laurent", hash, "VC-25-0102", languagesId),
                new Student("Tommy Nguyen", "tommy.nguyen", hash, "VC-23-0888", businessId),
                new Student("Sofia Castellanos", "sofia.castellanos", hash, "VC-25-0219", languagesId)));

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

        log.info("Demo data loaded: Spring 2027, 10 users, 8 course offerings.");
    }
}
