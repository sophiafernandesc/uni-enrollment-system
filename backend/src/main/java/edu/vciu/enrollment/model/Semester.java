package edu.vciu.enrollment.model;

import edu.vciu.enrollment.exception.BusinessRuleException;
import java.time.LocalDateTime;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/** An academic term, such as "Spring 2027", with its registration period. */
@Document(collection = "semesters")
public class Semester {

    @Id
    private String id;
    private String name;
    private RegistrationPeriod registrationPeriod;

    protected Semester() {
    }

    public Semester(String name) {
        this.name = name;
    }

    public void definePeriod(LocalDateTime start, LocalDateTime end) {
        this.registrationPeriod = new RegistrationPeriod(start, end);
    }

    public boolean isRegistrationOpen(LocalDateTime now) {
        return registrationPeriod != null && registrationPeriod.isOpen(now);
    }

    public void closeRegistration() {
        if (registrationPeriod == null) {
            throw new BusinessRuleException("This semester has no registration period.");
        }
        registrationPeriod.close();
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public RegistrationPeriod getRegistrationPeriod() {
        return registrationPeriod;
    }
}
