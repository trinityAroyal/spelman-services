// components/ProviderCard.js
import React, { useState } from 'react';
import './ProviderCard.css';

const ProviderCard = ({ name, service, rating, price, image, bio }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
  };

  return (
    <div className="provider-card">
      <div className="provider-header">
        <div className="provider-image">
          {image}
        </div>
        <div className="provider-info">
          <h3 className="provider-name">{name}</h3>
          <p className="provider-service">{service}</p>
          <div className="provider-rating">
            <span className="stars">{renderStars(rating)}</span>
            <span className="rating-number">({rating})</span>
          </div>
          <p className="provider-price">{price}</p>
        </div>
      </div>
      
      <div className="provider-bio">
        <p className={isExpanded ? 'expanded' : 'collapsed'}>
          {bio}
        </p>
        <button 
          className="expand-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show Less' : 'Read More'}
        </button>
      </div>
      
      <div className="provider-actions">
        <button className="action-btn primary">Book Service</button>
        <button className="action-btn secondary">View Instagram</button>
      </div>
    </div>
  );
};

export default ProviderCard;