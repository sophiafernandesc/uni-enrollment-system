package edu.vciu.enrollment;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

// The test profile (application-test.properties) keeps the context away from Atlas and off the demo data.
@SpringBootTest
@ActiveProfiles("test")
class EnrollmentApplicationTests {

    @Test
    void contextLoads() {
    }
}
