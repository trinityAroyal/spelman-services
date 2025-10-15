// components/ContactForm.js
import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ providers }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    provider: '',
    serviceType: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        provider: '',
        serviceType: '',
        message: ''
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="success-message">
        <h3>🎉 Message Sent Successfully!</h3>
        <p>The student provided will contact you shortly. Please be on the look out for a text.</p>
      </div>
    );
  }

  return (
    <div className="contact-form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="number">Your Number</label>
            <input
              type="number"
              id="number"
              name="number"
              value={formData.number}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="provider">Select Student</label>
            <select
              id="provider"
              name="provider"
              value={formData.provider}
              onChange={handleChange}
              required
            >
              <option value="">Choose a provider...</option>
              {providers.map(provider => (
                <option key={provider.id} value={provider.name}>
                  {provider.name} - {provider.service}
                </option>
              ))}
            </select>
          </div>
          
        </div>

        <div className="form-group">
          <label htmlFor="serviceType">Service Type</label>
          <input
            type="text"
            id="serviceType"
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            placeholder="e.g., Data Structures, Box Braids, Cajun Plate"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="Add any details about your requested service.."
            required
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          Send Request
        </button>
      </form>
    </div>
  );
};

export default ContactForm;