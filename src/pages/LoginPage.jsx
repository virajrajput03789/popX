import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login
    navigate('/profile');
  };

  return (
    <div className="login-container">
      <h1 className="page-title">Signin to your <br /> PopX account</h1>
      <p className="page-subtitle">
        Lorem ipsum dolor sit amet, <br />
        consectetur adipiscing elit.
      </p>

      <form className="login-form" onSubmit={handleLogin}>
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

        <CustomButton 
          type="submit" 
          variant="primary"
          style={{ 
            backgroundColor: formData.email && formData.password ? 'var(--primary-purple)' : '#CBCBCB',
            marginTop: '10px'
          }}
        >
          Login
        </CustomButton>
      </form>
    </div>
  );
};

export default LoginPage;
