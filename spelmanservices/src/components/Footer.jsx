// components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">🎓</span>
            <h3>Spelman Service Hub</h3>
          </div>
          <p>Connecting Spelman students with trusted peer services. Supporting entrepreneurship and collaboration within the Spelman Sisterhood.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#services">Browse Services</a></li>
            <li><a href="#providers">Find Providers</a></li>
            <li><a href="#become-provider">Become a Provider</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#contact">Contact Support</a></li>
            <li><a href="#safety">Safety Guidelines</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Info</h4>
          <div className="contact-info">
            <p>📍 Spelman College</p>
            <p>📧 studentportalservices@spelman.edu</p>
            <p>📞 (404) 400-0400</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Spelman Service Hub. All rights reserved. Proudly supporting Spelman entrepreneurs.</p>
      </div>
    </footer>
  );
};

export default Footer;