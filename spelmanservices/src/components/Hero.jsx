// components/Hero.js
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Welcome</h1>
          <p>Connect with talented Spelman students offering academic support, creative services, beauty services, and more. Support your peers' services.</p>
          <div className="hero-buttons">
            <button className="btn primary">Browse</button>
            <button className="btn secondary">Become a Provider</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;