// src/components/StudentList.js
import React from 'react';
import Card from './Card';
import Button from './Button';

const StudentList = ({ students, onEdit, onDelete }) => {
  return (
    <div>
      {students.map((student) => (
        <Card key={student.id} title={`${student.name} (Roll: ${student.rollNo})`}>
          <p>Class: {student.class}</p>
          <p>Age: {student.age}</p>
          <Button text="Edit" variant="warning" onClick={() => onEdit(student)} />
          <Button text="Delete" variant="danger" onClick={() => onDelete(student.id)} />
        </Card>
      ))}
    </div>
  );
};

export default StudentList;