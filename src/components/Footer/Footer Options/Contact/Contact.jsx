import React, { useState } from 'react';
import './Contact.css'; // Make sure to create this CSS file

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isFormExpanded, setIsFormExpanded] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const ContactIcon = ({ type, highlighted = false }) => {
    const iconMap = {
      package: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16.5 9.4L7.55 4.24"/>
          <path d="M21 16V8a2 2 0 0 0-1-1.73L12 1a2 2 0 0 0-2 0L2 6.27A2 2 0 0 0 1 8v8a2 2 0 0 0 1 1.73L10 23a2 2 0 0 0 2 0l8-5.27A2 2 0 0 0 21 16z"/>
          <polyline points="3.29,7 12,12 20.71,7"/>
          <line x1="12" y1="22" x2="12" y2="12"/>
        </svg>
      ),
      rotate: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2.5 2v6h6M21.5 22v-6h-6"/>
          <path d="M22 12A10 10 0 0 0 12 2"/>
          <path d="M2 12A10 10 0 0 1 12 22"/>
        </svg>
      ),
      x: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      ),
      alert: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <circle cx="12" cy="17" r="1"/>
        </svg>
      )
    };

    return (
      <div className={`contact-icon ${highlighted ? 'highlighted' : ''}`}>
        {iconMap[type]}
      </div>
    );
  };

  const contactOptions = [
    {
      id: 'track',
      icon: 'package',
      label: 'Track order',
      highlighted: false
    },
    {
      id: 'return',
      icon: 'rotate',
      label: 'Return order',
      highlighted: false
    },
    {
      id: 'cancel',
      icon: 'x',
      label: 'Cancel order',
      highlighted: false
    },
    {
      id: 'report',
      icon: 'alert',
      label: 'Report issue',
      highlighted: true
    }
  ];

  return (
    <div className="contact-container">
      <div className="contact-content">
        {/* Header */}
        <div className="contact-header">
          <p className="traffic-notice">
            We're experiencing a high volume of traffic and messages, so we kindly ask
            for your patience. We'll get back to you within 2-7 working days. Thank you
            for your understanding.
          </p>
          <h1 className="contact-title">Contact</h1>
        </div>

        {/* Contact Options Grid */}
        <div className="contact-options">
          {contactOptions.map((option) => (
            <div 
              key={option.id}
              className={`contact-option ${option.highlighted ? 'highlighted' : ''}`}
              onClick={() => console.log(`Selected: ${option.label}`)}
            >
              <div className="option-icon">
                <ContactIcon type={option.icon} highlighted={option.highlighted} />
              </div>
              <span className="option-text">
                {option.label}
              </span>
            </div>
          ))}
        </div>

        {/* Contact Form Card */}
        <div className="contact-form-card">
          {/* Form Header */}
          <div 
            className="form-header"
            onClick={() => setIsFormExpanded(!isFormExpanded)}
          >
            <span className="form-header-title">Contact us</span>
            <span className={`chevron-icon ${isFormExpanded ? 'expanded' : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6,9 12,15 18,9"/>
              </svg>
            </span>
          </div>

          {/* Form Content */}
          <div className={`form-content ${!isFormExpanded ? 'hidden' : ''}`}>
            <h2 className="form-heading">Contact us</h2>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full name <span className="required">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email <span className="required">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="subject" className="form-label">
                  Subject <span className="required">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Type a subject"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="message" className="form-label">
                  Message <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  required
                />
              </div>

              <div className="file-upload">
                <div className="file-upload-content">
                  <span className="file-upload-text">Attach Files</span>
                  <input 
                    type="file" 
                    multiple 
                    className="file-input"
                    accept="*/*"
                  />
                </div>
                <p className="file-upload-info">
                  Attach up to 10 files. The maximum allowed size per file is 10 MB.
                </p>
              </div>

              <button 
                type="submit"
                className="submit-button"
              >
                Send
              </button>

              <div className="recaptcha-notice">
                This site is protected by reCAPTCHA Enterprise and the Google{' '}
                <a href="#" className="privacy-link">Privacy Policy</a> and{' '}
                <a href="#" className="privacy-link">Terms of Service</a> apply.
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;