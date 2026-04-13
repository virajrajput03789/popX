import React from 'react';
import { MdCameraAlt } from 'react-icons/md';
import './ProfilePage.css';

const ProfilePage = () => {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2 className="header-title">Account Settings</h2>
      </div>

      <div className="profile-content">
        <div className="user-info-section">
          <div className="avatar-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
              alt="User" 
              className="avatar-img"
            />
            <div className="camera-icon">
              <MdCameraAlt />
            </div>
          </div>
          <div className="user-details">
            <h3 className="user-name">Marry Doe</h3>
            <p className="user-email">Marry@Gmail.Com</p>
          </div>
        </div>

        <div className="bio-section">
          <p className="bio-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make 
            a type specimen book.
          </p>
        </div>
      </div>
      
      <div className="bottom-divider"></div>
    </div>
  );
};

export default ProfilePage;
