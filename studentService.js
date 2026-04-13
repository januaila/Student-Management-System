import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/students';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// GET all students
export const getAllStudents = () => api.get('/');

// GET student by ID
export const getStudentById = (id) => api.get(`/${id}`);

// GET search
export const searchStudents = (keyword) => api.get(`/search?keyword=${keyword}`);

// POST add student
export const addStudent = (studentData) => api.post('/', studentData);

// PUT update student
export const updateStudent = (id, studentData) => api.put(`/${id}`, studentData);

// DELETE student
export const deleteStudent = (id) => api.delete(`/${id}`);

export default api;
