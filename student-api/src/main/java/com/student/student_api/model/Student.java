package com.student.student_api.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class Student {

    private Long id;
    private String studentName;
    private String email;
    private LocalDate dateOfBirth;
    private String gender;
    private String course;
    private LocalDateTime registrationDate;

    public Student() {}

    public Long getId() { 
    	return id; 
    }
    public void setId(Long id) { 
    	this.id = id; 
    }

    public String getStudentName() { 
    	return studentName;
    }
    public void setStudentName(String studentName) { 
    	this.studentName = studentName; 
    }

    public String getEmail() { 
    	return email; 
    }
    public void setEmail(String email) { 
    	this.email = email;
    }

    public LocalDate getDateOfBirth() { 
    	return dateOfBirth; 
    }
    public void setDateOfBirth(LocalDate dateOfBirth) { 
    	this.dateOfBirth = dateOfBirth;
    }

    public String getGender() { 
    	return gender;
    }
    public void setGender(String gender) {
    	this.gender = gender; 
    }

    public String getCourse() { 
    	return course;
    }
    public void setCourse(String course) {
    	this.course = course;
    }

    public LocalDateTime getRegistrationDate() { 
    	return registrationDate; 
    }
    public void setRegistrationDate(LocalDateTime registrationDate) {
        this.registrationDate = registrationDate;
    }
}