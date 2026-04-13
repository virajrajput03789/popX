import React from 'react';
import '../styles/global.css';

const Layout = ({ children }) => {
  return (
    <div className="app-wrapper">
      {children}
    </div>
  );
};

export default Layout;
