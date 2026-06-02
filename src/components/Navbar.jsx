// src/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="logo">
          <img src="/assets/hero-img.png" alt="Logo" className="logo-img" style={{ height: '30px', marginRight: '8px' }} />
        </div>
        <div className="search-bar">Constitution</div>
      </div>
      <ul className="nav-links">
        <Link to="/login" className="nav-anchor">
          Login
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;