import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="signup-container">
      <h1 className="page-title">Create your <br /> PopX account</h1>

      <form className="signup-form" onSubmit={handleSignup}>
        <CustomInput
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <CustomInput
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <CustomInput
          label="Email Address"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <CustomInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <CustomInput
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />

        <div className="radio-section">
          <label className="radio-label">Are you an Agency?<span className="required-star">*</span></label>
          <div className="radio-group">
            <label className="radio-item">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={handleChange}
              />
              <span>Yes</span>
            </label>
            <label className="radio-item">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={handleChange}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <div className="signup-button-wrapper">
          <CustomButton type="submit" variant="primary">
            Create Account
          </CustomButton>
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
