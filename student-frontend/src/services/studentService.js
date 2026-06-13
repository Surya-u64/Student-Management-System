import axios from "axios";

const API_URL = "http://localhost:8081/api/students";

// Register a new student
export const registerStudent = (studentData) => {
  return axios.post(API_URL, studentData);
};

// Get all students
export const getAllStudents = () => {
  return axios.get(API_URL);
};
//
