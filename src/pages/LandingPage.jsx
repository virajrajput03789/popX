import React from 'react';
import { useNavigate } from 'react-router-dom';
import CustomButton from '../components/CustomButton';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="content-box">
        <h1 className="title">Welcome to PopX</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit.
        </p>
        
        <div className="button-group">
          <CustomButton onClick={() => navigate('/signup')} variant="primary">
            Create Account
          </CustomButton>
          <CustomButton 
            onClick={() => navigate('/login')} 
            variant="secondary"
            style={{ marginTop: '10px' }}
          >
            Already have an account? Login
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
