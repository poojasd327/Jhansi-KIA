import React, { useState } from 'react';
import './Contact.css';
import Hero from '../components/hero';
import Location from "../components/location"; // Changed to uppercase 'L'

const Contact = () => {
  const heroContent = {
    title: "Contact Us",
    subtitle: "Get in touch with our team for inquiries, support, or feedback",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Contact" },
  ];

  const [formData, setFormData] = useState({
    title: 'Mr',
    name: '',
    email: '',
    mobile_number: '',
    preferred_loc: '',
    enquiry_type: '',
    message: ''
  });

  const locations = [
    { value: '1', label: 'Shivamogga' },
    { value: '2', label: 'Davanagere' },
    { value: '3', label: 'Chikkamagaluru' },
    { value: '4', label: 'Chitradurga' }
  ];

  const enquiryTypes = [
    { value: 'Sales', label: 'Sales' },
    { value: 'Service', label: 'Service' },
    { value: 'Others', label: 'Others' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTitleChange = (value) => {
    setFormData(prev => ({
      ...prev,
      title: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting contact form:', formData);
    // Add your form submission logic here
    setFormData({
      title: 'Mr',
      name: '',
      email: '',
      mobile_number: '',
      preferred_loc: '',
      enquiry_type: '',
      message: ''
    });
  };

  return (
    <>
      <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsContact} />
      
      <section className="contact-container">
        <div className="contact-wrapper">
          <div className="contact-header">
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-subtitle">Fill out the form below and we'll get back to you soon</p>
          </div>

          <div className="contact-form-container">
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                {/* Row 1: Title selection (round buttons) + Name */}
                <div className="contact-form-row first" style={{ marginBottom: '0px' }}>
                  <div className="contact-form-group contact-title-group">
                    <div className="contact-title-radio-container">
                      <div className="contact-radio-buttons">
                        <label className={`contact-radio-label ${formData.title === 'Mr' ? 'contact-selected' : ''}`}>
                          <input
                            type="radio"
                            name="title"
                            value="Mr"
                            checked={formData.title === 'Mr'}
                            onChange={() => handleTitleChange('Mr')}
                            className="contact-radio-input"
                          />
                          <span className="contact-radio-text">Mr</span>
                        </label>
                        <label className={`contact-radio-label ${formData.title === 'Mrs' ? 'contact-selected' : ''}`}>
                          <input
                            type="radio"
                            name="title"
                            value="Mrs"
                            checked={formData.title === 'Mrs'}
                            onChange={() => handleTitleChange('Mrs')}
                            className="contact-radio-input"
                          />
                          <span className="contact-radio-text">Mrs</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="contact-form-group contact-name-group">
                    <label className="contact-form-label">Full Name*</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Email and Mobile */}
                <div className="contact-form-row" style={{ marginBottom: '20px' }}>
                  <div className="contact-form-group">
                    <label className="contact-form-label">Email*</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Mobile Number*</label>
                    <input
                      type="tel"
                      name="mobile_number"
                      value={formData.mobile_number}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Row 3: Preferred Location and Enquiry Type */}
                <div className="contact-form-row" style={{ marginBottom: '20px' }}>
                  <div className="contact-form-group">
                    <label className="contact-form-label">Preferred Location*</label>
                    <select
                      name="preferred_loc"
                      value={formData.preferred_loc}
                      onChange={handleInputChange}
                      className="contact-form-select"
                      required
                    >
                      <option value="">Select Location</option>
                      {locations.map(loc => (
                        <option key={loc.value} value={loc.value}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Enquiry Type*</label>
                    <select
                      name="enquiry_type"
                      value={formData.enquiry_type}
                      onChange={handleInputChange}
                      className="contact-form-select"
                      required
                    >
                      <option value="">Select Enquiry Type</option>
                      {enquiryTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Row - Full width in desktop */}
                <div className="contact-form-row contact-message-row" style={{ marginBottom: '20px' }}>
                  <div className="contact-form-group contact-message-full-width">
                    <label className="contact-form-label">Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="contact-form-row contact-submit-row" style={{ marginBottom: '20px' }}>
                  <div className="contact-form-group">
                    <button type="submit" className="contact-submit-btn">
                      Send Message
                      <span className="contact-submit-arrow">→</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Render the Location component here - NO curly braces needed */}
      <Location showHero={false} />
    </>
  );
};

export default Contact;