import React, { useState, useEffect } from 'react';
import './Service.css';
import Hero from '../components/hero';

const Service = () => {
  const heroContent = {
    title: "KIA Services",
    subtitle: "Premium maintenance, repair, and care for your KIA vehicle",
  };

  const breadcrumbsServices = [
    { label: "Home", link: "/" },
    { label: "Services" },
  ];

  // Get initial tab from URL or default to service-booking
  const getInitialTab = () => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    return tab || 'service-booking';
  };

  const [activeTab, setActiveTab] = useState(getInitialTab());
  const [formData, setFormData] = useState({
    title: 'Mr',
    name: '',
    email: '',
    mobile_number: '',
    preferred_loc: '',
    car: '',
    select_date: '',
    select_time: '',
    message: ''
  });

  // Update active tab when URL changes
  useEffect(() => {
    const handleTabChange = () => {
      const newTab = getInitialTab();
      if (newTab !== activeTab) {
        setActiveTab(newTab);
      }
    };

    handleTabChange();
    
    // Optional: Listen for browser back/forward
    window.addEventListener('popstate', handleTabChange);
    return () => window.removeEventListener('popstate', handleTabChange);
  }, []);

  // Function to update URL without page reload
  const changeTabWithURL = (tabId) => {
    setActiveTab(tabId);
    const newUrl = `${window.location.pathname}?tab=${tabId}`;
    window.history.pushState({ tab: tabId }, '', newUrl);
  };

  const locations = [
    { value: '1', label: 'Shivamogga' },
    { value: '2', label: 'Davanagere' },
    { value: '3', label: 'Chikkamagaluru' },
    { value: '4', label: 'Chitradurga' }
  ];

  const cars = [
    { value: '1', label: 'Sonet' },
    { value: '2', label: 'Seltos' },
    { value: '3', label: 'Carens' },
    { value: '6', label: 'EV6 ELECTRIC' },
    { value: '7', label: 'Syros' }
  ];

  const tabs = [
    { id: 'test-drive', label: 'Book Test Drive', icon: 'fa fa-car' },
    { id: 'service-booking', label: 'Service Booking', icon: 'fa fa-cogs' },
    { id: 'e-book', label: 'E-Book Your KIA', icon: 'fa fa-book' }
  ];

  // Different headings for each tab
  const getHeadingForTab = (tabId) => {
    switch(tabId) {
      case 'test-drive':
        return {
          title: "Experience KIA on the Road",
          subtitle: "Schedule a test drive with your preferred KIA model"
        };
      case 'service-booking':
        return {
          title: "Book Your KIA Service",
          subtitle: "Schedule maintenance or repair for your KIA vehicle"
        };
      case 'e-book':
        return {
          title: "E-Book Your KIA",
          subtitle: "Reserve your KIA vehicle online for a seamless purchase experience"
        };
      default:
        return {
          title: "Book Your KIA Experience",
          subtitle: "Choose from our premium services"
        };
    }
  };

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
    console.log(`Submitting ${activeTab} form:`, formData);
    setFormData({
      title: 'Mr',
      name: '',
      email: '',
      mobile_number: '',
      preferred_loc: '',
      car: '',
      select_date: '',
      select_time: '',
      message: ''
    });
  };

  const renderForm = () => {
    const isEBook = activeTab === 'e-book';
    
    return (
      <form className={`service-form ${isEBook ? 'e-book-form' : ''}`} onSubmit={handleSubmit}>
        {/* Row 1: Title selection (round buttons) + Name */}
        <div className="form-row first" style={{ marginBottom: '25px' }}>
          <div className="form-group title-group twirl">
            <div className="title-radio-container">
              <div className="radio-buttons">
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
                <label className={`radio-label ${formData.title === 'Mrs' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="title"
                    value="Mrs"
                    checked={formData.title === 'Mrs'}
                    onChange={() => handleTitleChange('Mrs')}
                    className="radio-input"
                  />
                  <span className="radio-text">Mrs</span>
                </label>
              </div>
            </div>
          </div>
          
          <div className="form-group name-group">
            <label className="form-label">Full Name*</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        {/* Row 2: 3 inputs - Email, Mobile, Location */}
        <div className="form-row" style={{ marginBottom: '25px' }}>
          <div className="form-group">
            <label className="form-label">Email*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number*</label>
            <input
              type="tel"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Preferred Location*</label>
            <select
              name="preferred_loc"
              value={formData.preferred_loc}
              onChange={handleInputChange}
              className="form-select"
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
        </div>

        {/* Row 3: 3 inputs - Car, Date, Time */}
        <div className="form-row" style={{ marginBottom: '25px' }}>
          <div className="form-group">
            <label className="form-label">Select Car*</label>
            <select
              name="car"
              value={formData.car}
              onChange={handleInputChange}
              className="form-select"
              required
            >
              <option value="">Select Car</option>
              {cars.map(car => (
                <option key={car.value} value={car.value}>
                  {car.label}
                </option>
              ))}
            </select>
          </div>

          {!isEBook ? (
            <>
              <div className="form-group">
                <label className="form-label">Preferred Date*</label>
                <input
                  type="date"
                  name="select_date"
                  value={formData.select_date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Time*</label>
                <input
                  type="time"
                  name="select_time"
                  value={formData.select_time}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">Booking Reference</label>
                <input
                  type="text"
                  name="booking_ref"
                  placeholder="Optional"
                  value={formData.booking_ref || ''}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Additional Info</label>
                <input
                  type="text"
                  placeholder="Optional"
                  disabled
                  className="disabled-input"
                />
              </div>
            </>
          )}
        </div>

        {/* Message Row - Row 4 */}
        <div className="form-row message-row" style={{ marginBottom: '25px' }}>
          <div className="form-group">
            <label className="form-label">Additional Notes / Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-row submit-row" style={{ marginBottom: '25px' }}>
          <div className="form-group">
            <button type="submit" className="submit-btn">
              Submit Request
              <span className="submit-arrow">→</span>
            </button>
          </div>
        </div>
      </form>
    );
  };

  const currentHeading = getHeadingForTab(activeTab);

  return (
    <>
      <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsServices} />
      <section className="service-container">
        <div className="service-wrapper">
          <div className="service-header">
            <h2 className="service-title">{currentHeading.title}</h2>
            <p className="service-subtitle">{currentHeading.subtitle}</p>
          </div>

          <div className="tabs-container">
            <div className="tabs-header">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => changeTabWithURL(tab.id)}
                >
                  <span className="tab-icon">
                    <i className={tab.icon}></i>
                  </span>
                  <span className="tab-label">{tab.label}</span>
                  <span className="tab-indicator"></span>
                </button>
              ))}
            </div>

            <div className="tab-content">
              <div className="content-wrapper">
                <div className="form-container full-width">
                  {renderForm()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Service;