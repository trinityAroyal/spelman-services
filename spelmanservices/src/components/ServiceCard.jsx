// components/ServiceCard.js
import React, { useState } from 'react';
import './ServiceCard.css';

const ServiceCard = ({ title, description, icon, category }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      academic: '#3498db',
      beauty: '#e74c3c',
      creative: '#9b59b6',
      food: '#2ecc71'
    };
    return colors[category] || '#95a5a6';
  };

  return (
    <div 
      className={`service-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        borderTop: `4px solid ${getCategoryColor(category)}`,
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)'
      }}
    >
      <div className="service-icon" style={{ color: getCategoryColor(category) }}>
        {icon}
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <button className="service-btn" style={{ backgroundColor: getCategoryColor(category) }}>
        Explore Services
      </button>
    </div>
  );
};

export default ServiceCard;