import React, { useState, useEffect } from 'react';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';
import Card from '../components/Card';
import { getStudents, deleteStudent } from '../utils/storage';

const ViewStudents = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // Default sort by name

  useEffect(() => {
    setStudents(getStudents());
  }, []);

  const handleAdd = (newStudent) => {
    setStudents(getStudents());
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleDelete = (id) => {
    deleteStudent(id);
    setStudents(getStudents());
    alert('Student deleted successfully!');
  };

  const handleUpdate = () => {
    setStudents(getStudents());
    setEditingStudent(null);
  };

  // Filter students based on search term
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'age') return a.age - b.age;
    if (sortBy === 'class') return a.class.localeCompare(b.class);
    return 0;
  });

  return (
    <div>
      <h2>View Students</h2>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name or roll number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="age">Sort by Age</option>
          <option value="class">Sort by Class</option>
        </select>
      </div>
      {editingStudent && (
        <Card title="Edit Student">
          <StudentForm onAdd={handleUpdate} initialData={editingStudent} isEdit={true} />
        </Card>
      )}
      <StudentList students={sortedStudents} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default ViewStudents;