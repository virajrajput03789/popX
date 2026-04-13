import React, { useState } from 'react';
import './CustomInput.css';

const CustomInput = ({ label, type = 'text', value, onChange, name, required = false }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`input-container ${isFocused || value ? 'active' : ''}`}>
      <label className="input-label">
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="form-input"
        required={required}
      />
    </div>
  );
};

export default CustomInput;
