// src/utils/storage.js
export const saveStudent = (student) => {
  const students = getStudents();
  const existingIndex = students.findIndex((s) => s.id === student.id);
  if (existingIndex >= 0) {
    students[existingIndex] = student;
  } else {
    students.push(student);
  }
  localStorage.setItem('students', JSON.stringify(students));
};

export const getStudents = () => {
  return JSON.parse(localStorage.getItem('students') || '[]');
};

export const deleteStudent = (id) => {
  const students = getStudents().filter((student) => student.id !== id);
  localStorage.setItem('students', JSON.stringify(students));
};