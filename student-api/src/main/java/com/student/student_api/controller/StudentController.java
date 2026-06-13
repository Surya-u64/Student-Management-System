package com.student.student_api.controller;



import com.student.student_api.model.Student;

import com.student.student_api.repository.StudentRepository;
import com.student.student_api_exception.StudentNotFoundException;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;



@RestController

@RequestMapping("/api/students")

@CrossOrigin(origins = "*")

public class StudentController {



	
    private final StudentRepository studentRepository;



    public StudentController(StudentRepository studentRepository) {

        this.studentRepository = studentRepository;

    }



    @PostMapping

    public ResponseEntity<String> createStudent(@RequestBody Student student) {

        studentRepository.save(student);

        return ResponseEntity.ok("Student registered successfully!");

    }



    @GetMapping

    public ResponseEntity<List<Student>> getAllStudents() {

        return ResponseEntity.ok(studentRepository.findAll());

    }



    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(
            @PathVariable Long id) {

        Student student = studentRepository.findById(id);

        if(student == null) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id
            );
        }

        return ResponseEntity.ok(student);
    }


    @PutMapping("/{id}")
    public ResponseEntity<String> updateStudent(
            @PathVariable Long id,
            @RequestBody Student student) {

        if (!studentRepository.exists(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id
            );
        }

        student.setId(id);
        studentRepository.update(student);

        return ResponseEntity.ok("Student updated successfully!");
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {

        if (!studentRepository.exists(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id
            );
        }

        studentRepository.delete(id);

        return ResponseEntity.ok("Student deleted successfully!");
    }



    @GetMapping("/search")

    public ResponseEntity<List<Student>> searchStudent(@RequestParam String name) {

        return ResponseEntity.ok(studentRepository.findByName(name));

    }



    @GetMapping("/count")

    public ResponseEntity<Long> getStudentCount() {

        return ResponseEntity.ok(studentRepository.count());

    }



    @GetMapping("/course/{course}")
    public ResponseEntity<List<Student>> getByCourse(
            @PathVariable String course) {

        List<Student> students = studentRepository.findByCourse(course);

        if (students.isEmpty()) {
            throw new StudentNotFoundException(
                    "No students found for course: " + course
            );
        }

        return ResponseEntity.ok(students);
    }


    @GetMapping("/gender/{gender}")

    public ResponseEntity<List<Student>> getByGender(@PathVariable String gender) {

        return ResponseEntity.ok(studentRepository.findByGender(gender));

    }



    @GetMapping("/exists/{id}")

    public ResponseEntity<Boolean> existsStudent(@PathVariable Long id) {

        return ResponseEntity.ok(studentRepository.exists(id));

    }

}