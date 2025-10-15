// components/Header.js
import React from 'react';
import './Header.css';

const Header = ({ searchTerm, onSearchChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🎓</span>
          <h1>Spelman Student Service Hub</h1>
        </div>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search services or providers..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
        
        <nav className="nav">
          <a href="#services">Services</a>
          <a href="#providers">Providers</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;