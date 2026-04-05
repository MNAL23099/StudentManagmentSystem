// src/components/Button.js
import React from 'react';

const Button = ({ text, onClick, type = 'button', variant = 'primary' }) => {
  return (
    <button className={`btn btn-${variant} m-2`} type={type} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;