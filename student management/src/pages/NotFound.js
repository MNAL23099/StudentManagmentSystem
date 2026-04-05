// src/pages/NotFound.js
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="text-center">
      <h2>404 - Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/">
        <Button text="Go to Home" />
      </Link>
    </div>
  );
};

export default NotFound;