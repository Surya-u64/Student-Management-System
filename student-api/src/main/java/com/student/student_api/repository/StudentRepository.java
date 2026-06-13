package com.student.student_api.repository;

import com.student.student_api.model.Student;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class StudentRepository {

    private final JdbcTemplate jdbcTemplate;

    public StudentRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void save(Student student) {
        String sql = "INSERT INTO students (student_name, email, date_of_birth, gender, course) VALUES (?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql,
                student.getStudentName(),
                student.getEmail(),
                student.getDateOfBirth(),
                student.getGender(),
                student.getCourse()
        );
    }

    public List<Student> findAll() {
        String sql = "SELECT * FROM students ORDER BY registration_date DESC";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Student s = new Student();
            s.setId(rs.getLong("id"));
            s.setStudentName(rs.getString("student_name"));
            s.setEmail(rs.getString("email"));
            s.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            s.setGender(rs.getString("gender"));
            s.setCourse(rs.getString("course"));
            s.setRegistrationDate(rs.getTimestamp("registration_date").toLocalDateTime());
            return s;
        });
    }

    public Student findById(Long id) {
        String sql = "SELECT * FROM students WHERE id = ?";
        List<Student> result = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Student s = new Student();
            s.setId(rs.getLong("id"));
            s.setStudentName(rs.getString("student_name"));
            s.setEmail(rs.getString("email"));
            s.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            s.setGender(rs.getString("gender"));
            s.setCourse(rs.getString("course"));
            s.setRegistrationDate(rs.getTimestamp("registration_date").toLocalDateTime());
            return s;
        }, id);
        return result.isEmpty() ? null : result.get(0);
    }

    public void update(Student student) {
        String sql = "UPDATE students SET student_name=?, email=?, date_of_birth=?, gender=?, course=? WHERE id=?";
        jdbcTemplate.update(sql,
                student.getStudentName(),
                student.getEmail(),
                student.getDateOfBirth(),
                student.getGender(),
                student.getCourse(),
                student.getId()
        );
    }

    public void delete(Long id) {
        jdbcTemplate.update("DELETE FROM students WHERE id = ?", id);
    }

    public List<Student> findByName(String name) {
        String sql = "SELECT * FROM students WHERE LOWER(student_name) LIKE LOWER(?) ORDER BY registration_date DESC";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Student s = new Student();
            s.setId(rs.getLong("id"));
            s.setStudentName(rs.getString("student_name"));
            s.setEmail(rs.getString("email"));
            s.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            s.setGender(rs.getString("gender"));
            s.setCourse(rs.getString("course"));
            s.setRegistrationDate(rs.getTimestamp("registration_date").toLocalDateTime());
            return s;
        }, "%" + name + "%");
    }

    public Long count() {
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM students", Long.class);
    }

    public List<Student> findByCourse(String course) {
        String sql = "SELECT * FROM students WHERE LOWER(course) = LOWER(?) ORDER BY registration_date DESC";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Student s = new Student();
            s.setId(rs.getLong("id"));
            s.setStudentName(rs.getString("student_name"));
            s.setEmail(rs.getString("email"));
            s.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            s.setGender(rs.getString("gender"));
            s.setCourse(rs.getString("course"));
            s.setRegistrationDate(rs.getTimestamp("registration_date").toLocalDateTime());
            return s;
        }, course);
    }

    public List<Student> findByGender(String gender) {
        String sql = "SELECT * FROM students WHERE gender = ? ORDER BY registration_date DESC";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Student s = new Student();
            s.setId(rs.getLong("id"));
            s.setStudentName(rs.getString("student_name"));
            s.setEmail(rs.getString("email"));
            s.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            s.setGender(rs.getString("gender"));
            s.setCourse(rs.getString("course"));
            s.setRegistrationDate(rs.getTimestamp("registration_date").toLocalDateTime());
            return s;
        }, gender);
    }

    public boolean exists(Long id) {
        Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM students WHERE id = ?", Integer.class, id);
        return count != null && count > 0;
    }
}