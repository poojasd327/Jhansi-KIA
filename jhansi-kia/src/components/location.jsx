import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './location.css';
import Hero from '../components/hero';
import shimoga from "../assets/shimoga.webp"
import dvg from "../assets/dvg.webp"
import ckm from "../assets/ckm.webp"

// Add showHero prop with default value true
const Location = ({ showHero = true }) => {
  const location = useLocation();
  const locationRefs = useRef({});
  const [activeLocation, setActiveLocation] = useState('shivamogga');
  const [isLoading, setIsLoading] = useState(true);
  const [scrollExecuted, setScrollExecuted] = useState(false);

  const heroContent = {
    title: "Find KIA Dealers",
    subtitle: "Locate your nearest KIA dealership for sales, service, and support",
  };

  const breadcrumbsFindUs = [
    { label: "Home", link: "/" },
    { label: "Find Us" },
  ];

  const locations = [
    {
      id: 'shivamogga',
      name: 'JANSI KIA Shivamogga',
      image: shimoga,
      address: 'Solapur - Mangalore Hwy, Vidya Nagar,Shivamogga, Karnataka - 577203',
      phone: '+91 9538416666',
      type: 'Sales & Service',
      lat: 13.9299,
      lng: 75.5681,
      timing: 'Mon-Sat: 9 AM - 8 PM, Sun: 10 AM - 6 PM',
      pinColor: '#0b8ef1'
    },
    {
      id: 'davanagere',
      name: 'JANSI KIA Davanagere',
      image: dvg,
      address: ' Jansi Kia,PB Rd, opp. GMIT COLLEGE, Davanagere, Karnataka - 577006',
      phone: '+91 9538551444',
      type: 'Sales & Service',
      lat: 14.4669,
      lng: 75.9269,
      timing: 'Mon-Sat: 9 AM - 8 PM, Sun: 10 AM - 6 PM',
      pinColor: '#0b8ef1'
    },
    {
      id: 'chikkamagaluru',
      name: 'JANSI KIA Chikkamagaluru',
      image: ckm,
      address: 'Chikmagalur- Kadur Bypass Rd, opp. Brigade Serenity, Chikmagalur, Karnataka - 577102',
      phone: '+91 9364892682',
      type: 'Sales & Service',
      lat: 13.3151,
      lng: 75.7751,
      timing: 'Mon-Sat: 9 AM - 8 PM, Sun: 10 AM - 6 PM',
      pinColor: '#0b8ef1'
    },
    {
      id: 'chitradurga',
      name: 'JANSI KIA Chitradurga',
      image: shimoga,
      address: 'Plot No. 74/C, KIADB Industrial Area, Kelakote, Chitradurga, Karnataka - 577501',
      phone: '+91 9364892698',
      type: 'Sales & Service',
      lat: 14.2254,
      lng: 76.3984,
      timing: 'Mon-Sat: 9 AM - 8 PM, Sun: 10 AM - 6 PM',
      pinColor: '#0b8ef1'
    }
  ];

  // Handle scroll to specific location when coming from Home page
  useEffect(() => {
    // Check if we have location state from navigation
    if (location.state && location.state.scrollToLocation && !scrollExecuted) {
      const locationId = location.state.scrollToLocation.toLowerCase();
      
      // Set a small delay to ensure component is rendered
      const timer = setTimeout(() => {
        // Set the active location
        setActiveLocation(locationId);
        
        // Scroll to the location card
        const element = document.getElementById(`location-${locationId}`);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
          // Add highlight effect
          element.classList.add('location-highlight');
          setTimeout(() => {
            element.classList.remove('location-highlight');
          }, 2000);
        }
        
        setScrollExecuted(true);
      }, 300);
      
      return () => clearTimeout(timer);
    }
    
    // If no specific location to scroll to, scroll to top
    if (showHero) {
      window.scrollTo(0, 0);
    }
  }, [location.state, scrollExecuted, showHero]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  // Create map URL with all 4 blue markers
  const getMapUrl = () => {
    const bounds = [
      Math.min(...locations.map(l => l.lng)) - 0.8,
      Math.min(...locations.map(l => l.lat)) - 0.8,
      Math.max(...locations.map(l => l.lng)) + 0.8,
      Math.max(...locations.map(l => l.lat)) + 0.8
    ];
    
    const markerParams = locations.map(loc => 
      `marker=${loc.lat},${loc.lng}`
    ).join('&');
    
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bounds.join(',')}&layer=mapnik&${markerParams}`;
  };

  // For a more advanced solution with custom blue pins, use Leaflet URL:
  const getLeafletMapUrl = () => {
    const bounds = [
      Math.min(...locations.map(l => l.lat)) - 0.5,
      Math.min(...locations.map(l => l.lng)) - 0.5,
      Math.max(...locations.map(l => l.lat)) + 0.5,
      Math.max(...locations.map(l => l.lng)) + 0.5
    ];
    
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bounds[1]},${bounds[0]},${bounds[3]},${bounds[2]}&layer=mapnik&marker=${locations[0].lat},${locations[0].lng}&marker=${locations[1].lat},${locations[1].lng}&marker=${locations[2].lat},${locations[2].lng}&marker=${locations[3].lat},${locations[3].lng}`;
  };

  const getGoogleMapsUrl = (address) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  const activeLocationData = locations.find(loc => loc.id === activeLocation) || locations[0];

  // Function to handle location card click
  const handleLocationClick = (locationId) => {
    setActiveLocation(locationId);
    
    // Scroll to the clicked location card
    const element = document.getElementById(`location-${locationId}`);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  };

  return (
    <>
      {/* Conditionally render Hero based on showHero prop */}
      {showHero && <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsFindUs} />}
      
      <div className="jansi-location-page">
        

        <div className="jansi-location-container-xl">
          <div className="jansi-location-layout">
            {/* LEFT SIDE - Locations List */}
            <div className="jansi-locations-side">
              <div className="jansi-locations-container">
                <h2 className="jansi-section-title">Our Showrooms</h2>
                <p className="jansi-section-subtitle">Click any location to view details on map</p>
                
                <div className="jansi-locations-grid">
                  {locations.map((location) => (
                    <div 
                      key={location.id}
                      id={`location-${location.id}`}
                      className={`jansi-location-card ${activeLocation === location.id ? 'jansi-active' : ''}`}
                      ref={(el) => (locationRefs.current[location.id] = el)}
                      onClick={() => handleLocationClick(location.id)}
                    >
                      <div className="jansi-card-image-small">
                        <img 
                          src={location.image} 
                          alt={location.name}
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="jansi-card-content-right">
                        <h3 className="jansi-card-title-small">{location.name}</h3>
                        
                        <div className="jansi-card-details-small">
                          <div className="jansi-detail-row-small">
                            <span className="jansi-icon-small">📍</span>
                            <span className="jansi-address-small">{location.address.split(',')[0]}</span>
                          </div>
                          
                          <div className="jansi-detail-row-small">
                            <span className="jansi-icon-small">📞</span>
                            <span className="jansi-phone-small">{location.phone}</span>
                          </div>
                          
                          <div className="jansi-detail-row-small">
                            <span className="jansi-icon-small">🕒</span>
                            <span className="jansi-timing-small">{location.timing}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Blue pin indicator for active location */}
                      <div className="jansi-pin-indicator" style={{
                        color: activeLocation === location.id ? location.pinColor : '#ccc'
                      }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Map */}
            <div className="jansi-map-side">
              <div className="jansi-map-container">
                <h2 className="jansi-section-title">📍 Karnataka Map</h2>
                <p className="jansi-map-subtitle">Showing all 4 JANSI KIA locations in Karnataka</p>
                
                <div className="jansi-map-frame">
                  {isLoading ? (
                    <div className="jansi-map-loading">
                      <div className="jansi-loading-spinner"></div>
                      <p>Loading map...</p>
                    </div>
                  ) : (
                    <div className="jansi-map-overlay-container">
                      {/* Map with ALL 4 LOCATIONS */}
                      <iframe 
                        src={getLeafletMapUrl()}
                        title="JANSI KIA Locations in Karnataka"
                        className="jansi-osm-map"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      ></iframe>
                      
                      {/* Info Window */}
                      <div className="jansi-map-info-window">
                        <div className="jansi-info-window-header">
                          <h3 className="jansi-info-window-title">{activeLocationData.name}</h3>
                          <span className="jansi-info-window-type">{activeLocationData.type}</span>
                        </div>
                        
                        <div className="jansi-info-window-content">
                          <div className="jansi-info-window-row">
                            <span className="jansi-info-icon" style={{color: activeLocationData.pinColor}}>📍</span>
                            <span className="jansi-info-window-label">Address:</span>
                            <p className="jansi-info-window-value">{activeLocationData.address}</p>
                          </div>
                          
                          <div className="jansi-info-window-row">
                            <span className="jansi-info-icon">📞</span>
                            <span className="jansi-info-window-label">Contact:</span>
                            <a 
                              href={`tel:${activeLocationData.phone.replace(/\s/g, '')}`}
                              className="jansi-info-window-value jansi-info-window-phone"
                            >
                              {activeLocationData.phone}
                            </a>
                          </div>
                          
                          <div className="jansi-info-window-row">
                            <span className="jansi-info-icon">🕒</span>
                            <span className="jansi-info-window-label">Hours:</span>
                            <p className="jansi-info-window-value">{activeLocationData.timing}</p>
                          </div>
                          
                          <div className="jansi-info-window-row">
                            <span className="jansi-info-icon">🗺️</span>
                            <span className="jansi-info-window-label">Coordinates:</span>
                            <p className="jansi-info-window-value">
                              {activeLocationData.lat.toFixed(4)}, {activeLocationData.lng.toFixed(4)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="jansi-info-window-actions">
                          <a 
                            href={`tel:${activeLocationData.phone.replace(/\s/g, '')}`}
                            className="jansi-info-window-btn jansi-info-call-btn"
                          >
                            <span>📞</span>
                            <span>Call Now</span>
                          </a>
                          <a
                            href={getGoogleMapsUrl(activeLocationData.address)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="jansi-info-window-btn jansi-info-directions-btn"
                          >
                            <span>🗺️</span>
                            <span>Directions</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Location;