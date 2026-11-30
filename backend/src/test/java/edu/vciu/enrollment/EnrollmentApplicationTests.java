package edu.vciu.enrollment;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

// Index creation and demo data are off so the context starts without a MongoDB server.
@SpringBootTest(properties = {"spring.data.mongodb.auto-index-creation=false", "app.seed.enabled=false"})
class EnrollmentApplicationTests {

    @Test
    void contextLoads() {
    }
}
