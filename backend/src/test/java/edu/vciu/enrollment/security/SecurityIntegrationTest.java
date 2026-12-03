package edu.vciu.enrollment.security;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import edu.vciu.enrollment.model.Semester;
import edu.vciu.enrollment.model.Student;
import edu.vciu.enrollment.repository.UserRepository;
import edu.vciu.enrollment.service.CourseOfferingService;
import edu.vciu.enrollment.service.SemesterService;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

/** Login and role-based access through the real security filter chain, without MongoDB. */
@SpringBootTest
@ActiveProfiles("test")
class SecurityIntegrationTest {

    @Autowired
    private WebApplicationContext context;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @MockitoBean
    private UserRepository userRepository;
    @MockitoBean
    private SemesterService semesterService;
    @MockitoBean
    private CourseOfferingService courseOfferingService;

    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        mvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();

        Student ana = new Student("Ana Ribeiro", "ana.ribeiro", passwordEncoder.encode("sunshine87"), "VC-24-0412", "program-1");
        ReflectionTestUtils.setField(ana, "id", "student-1");
        when(userRepository.findByUsername("ana.ribeiro")).thenReturn(Optional.of(ana));

        Semester spring = new Semester("Spring 2027");
        ReflectionTestUtils.setField(spring, "id", "spring-2027");
        when(semesterService.findCurrent()).thenReturn(spring);
        when(courseOfferingService.listBySemester(anyString())).thenReturn(List.of());
    }

    @Test
    void loginReturnsATokenAndTheRole() throws Exception {
        mvc.perform(login("ana.ribeiro", "sunshine87"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("STUDENT"))
                .andExpect(jsonPath("$.name").value("Ana Ribeiro"))
                .andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test
    void wrongPasswordIsUnauthorized() throws Exception {
        mvc.perform(login("ana.ribeiro", "wrong"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.detail").value("Invalid username or password."));
    }

    @Test
    void theRegistrationPeriodIsPublic() throws Exception {
        semesterService.findCurrent().definePeriod(LocalDateTime.of(2026, 11, 23, 0, 0), LocalDateTime.of(2026, 12, 11, 23, 59));

        mvc.perform(get("/api/public/registration-period"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.semesterName").value("Spring 2027"))
                .andExpect(jsonPath("$.start").value("2026-11-23T00:00:00"))
                .andExpect(jsonPath("$.end").value("2026-12-11T23:59:00"))
                .andExpect(jsonPath("$.closed").value(false));
    }

    @Test
    void portalRequiresAToken() throws Exception {
        mvc.perform(get("/api/student/offerings"))
                .andExpect(status().isUnauthorized())
                .andExpect(header().exists("WWW-Authenticate"))
                .andExpect(jsonPath("$.detail").value("Sign in to continue."));
    }

    @Test
    void studentTokenOpensTheStudentArea() throws Exception {
        mvc.perform(get("/api/student/offerings").header("Authorization", "Bearer " + tokenFor("ana.ribeiro")))
                .andExpect(status().isOk());
    }

    @Test
    void studentTokenCannotOpenOtherAreas() throws Exception {
        String token = tokenFor("ana.ribeiro");
        mvc.perform(get("/api/professor/offerings").header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403))
                .andExpect(jsonPath("$.detail").value("You do not have access to this page."));
        mvc.perform(get("/api/secretary/semesters").header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden());
    }

    @Test
    void tamperedTokenIsUnauthorized() throws Exception {
        String token = tokenFor("ana.ribeiro");
        mvc.perform(get("/api/student/offerings").header("Authorization", "Bearer " + token + "x"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.title").value("Unauthorized"));
    }

    private String tokenFor(String username) throws Exception {
        String body = mvc.perform(login(username, "sunshine87")).andReturn().getResponse().getContentAsString();
        return JsonPath.read(body, "$.token");
    }

    private static org.springframework.test.web.servlet.RequestBuilder login(String username, String password) {
        return post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"%s\",\"password\":\"%s\"}".formatted(username, password));
    }
}
