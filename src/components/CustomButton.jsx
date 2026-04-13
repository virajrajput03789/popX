import React from 'react';
import './CustomButton.css';

const CustomButton = ({ children, onClick, type = 'button', variant = 'primary', style }) => {
  return (
    <button
      type={type}
      className={`custom-button ${variant}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};

export default CustomButton;
