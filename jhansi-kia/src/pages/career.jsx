import React, { useState } from 'react';
import './career.css'; 
import Hero from '../components/hero';

const Career = () => {
  const heroContetnt = {
    title: "Build Your Career with KIA",
    subtitle: "Grow, learn, and succeed with a trusted automotive brand",
  }
  
  const breadcrumbsCareer = [
    { label: "Home", link: "/" },
    { label: "Career" },
  ];

  const [formData, setFormData] = useState({
    title: 'Mr',
    full_name: '',
    mobile_number: '',
    email: '',
    experience: '',
    message: ''
  });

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
    console.log('Submitting career form:', formData);
    // Add your form submission logic here
  };

  return (
    <>
      <Hero heroContetnt={heroContetnt} breadcrumbs={breadcrumbsCareer}/>
      <section className="career-container">
        <div className="career-wrapper">
          <div className="career-header">
            <h2 className="career-title">Career at Jansi Kia</h2>
            <p className="career-subtitle">
              Step into a workplace where ambition meets purpose. At Jansi Kia, we offer a culture of continuous learning, hands-on experience, and room to grow.
            </p>
          </div>

          <div className="career-main">
            {/* Left side - Form */}
            <div className="career-form-section">
              <div className="career-form-container">
                <div className="career-form-card">
                  <form className="career-form" onSubmit={handleSubmit}>
                    <h4 className="form-title">Apply Here</h4>
                    
                    {/* Title radio buttons and name field in the same row - EXACTLY like Service page */}
                    <div className="form-row title-name-row">
                      <div className="radio-group-wrapper">
                        <div className="radio-group">
                          <label className={`radio-label ${formData.title === 'Mr' ? 'selected' : ''}`}>
                            <input 
                              type="radio"
                              name="title"
                              value="Mr"
                              checked={formData.title === 'Mr'}
                              onChange={() => handleTitleChange('Mr')}
                              className="radio-input"
                            />
                            <span className="radio-text">Mr</span>
                          </label>
                          <label className={`radio-label ${formData.title === 'Ms' ? 'selected' : ''}`}>
                            <input 
                              type="radio"
                              name="title"
                              value="Ms"
                              checked={formData.title === 'Ms'}
                              onChange={() => handleTitleChange('Ms')}
                              className="radio-input"
                            />
                            <span className="radio-text">Ms</span>
                          </label>
                        </div>
                      </div>
                      <div className="name-field-wrapper">
                        <input 
                          className="field" 
                          type="text" 
                          name="full_name" 
                          value={formData.full_name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="field-wrapper">
                        <input 
                          className="field" 
                          type="number" 
                          name="mobile_number" 
                          value={formData.mobile_number}
                          onChange={handleInputChange}
                          placeholder="Mobile number" 
                          required 
                        />
                      </div>
                      <div className="field-wrapper">
                        <input 
                          className="field" 
                          type="email" 
                          name="email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="field-wrapper">
                        <input 
                          className="field" 
                          type="number" 
                          name="experience" 
                          value={formData.experience}
                          onChange={handleInputChange}
                          placeholder="Total years of experience" 
                          required 
                        />
                      </div>
                      <div className="field-wrapper">
                        <input className="field file-input" type="file" name="resume" accept=".pdf,.doc,.docx" />
                      </div>
                    </div>

                    <div className="block">
                      <textarea 
                        className="field textarea-field" 
                        name="message" 
                        rows="6" 
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Enter your message"
                      ></textarea>
                    </div>

                    <div className="block">
                      <button className="submit-button" type="submit">Submit</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
            {/* Right side - Positions */}
            <div className="career-positions-section">
              <div className="positions-card">
                <div className="positions-section">
                  <h4 className="positions-title">Open Positions</h4>
                  <div className="positions-list">
                    <div className="position-item">
                      <h5 className="position-name">Trying Me</h5>
                      <p className="position-info">
                        Experience: Experience<br />
                        Location: Shivamogga
                      </p>
                    </div>
                    <div className="position-item">
                      <h5 className="position-name">Sales Head</h5>
                      <p className="position-info">
                        Experience: 5+<br />
                        Location: Shivamogga
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Career;