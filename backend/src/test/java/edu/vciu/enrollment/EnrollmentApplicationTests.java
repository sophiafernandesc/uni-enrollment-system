package edu.vciu.enrollment;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

// Index creation is off so the context starts without a MongoDB server.
@SpringBootTest(properties = "spring.data.mongodb.auto-index-creation=false")
class EnrollmentApplicationTests {

    @Test
    void contextLoads() {
    }
}
