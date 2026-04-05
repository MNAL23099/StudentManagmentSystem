import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Home = () => {
  return (
    <div className="text-center p-5" style={{ backgroundColor: '#e6f3ff', borderRadius: '10px' }}>
      <h2>Welcome to Student Management System</h2>
      <p className="lead">Use the buttons below to manage student records.</p>
      <div className="mt-4">
        <Link to="/add">
          <Button text="Add New Student" variant="primary" />
        </Link>
        <Link to="/view">
          <Button text="View All Students" variant="secondary" />
        </Link>
      </div>
    </div>
  );
};

export default Home;