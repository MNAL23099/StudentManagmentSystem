// src/pages/AddStudent.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import Card from '../components/Card';

const AddStudent = () => {
  const navigate = useNavigate();

  const handleAdd = () => {
    navigate('/view');
  };

  return (
    <Card title="Add New Student">
      <StudentForm onAdd={handleAdd} />
    </Card>
  );
};

export default AddStudent;