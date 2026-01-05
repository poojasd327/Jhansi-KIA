import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import JansiKiaPopup from "../components/JansiKiaPopup";
import image1 from "../assets/CAR1.jpeg";
import image2 from "../assets/CAR2.jpeg";
import special from "../assets/special offers.webp";
import syrosImage from "../assets/syros-removebg-preview.png";
import sonet from "../assets/sonet.png";
import seltos from "../assets/seltos.png";
import carens from "../assets/carens.png";
import EV6 from "../assets/EV6.png";
import "./home.css";
import shimoga from "../assets/shimoga.webp";
import dvg from "../assets/dvg.webp";
import ckm from "../assets/ckm.webp";

const images = [image1, image2];

const cars = [
  {
    id: 1,
    name: "Sonet",
    image: sonet,
    route: "/car/sonet", // Changed route for individual component
  },
  {
    id: 2,
    name: "Seltos",
    image: seltos,
    route: "/car/seltos", // Changed route for individual component
  },
  {
    id: 3,
    name: "Carens",
    image: carens,
    route: "/car/carens", // Changed route for individual component
  },
  {
    id: 4,
    name: "EV6 Electric", // Updated name for consistency
    image: EV6,
    route: "/car/ev6", // Changed route for individual component
  },
  {
    id: 5,
    name: "Syros",
    image: syrosImage,
    route: "/car/syros", // Changed route for individual component
  },
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCar, setActiveCar] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupTimer, setPopupTimer] = useState(null);
  const cardRefs = useRef([]);
  
  const navigate = useNavigate();

  // Popup timer - show after 10 seconds
  useEffect(() => {
    if (popupTimer) {
      clearTimeout(popupTimer);
    }

    const timer = setTimeout(() => {
      console.log("Popup should show now (after 10 seconds)");
      setShowPopup(true);
    }, 10000);

    setPopupTimer(timer);

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showPopup]);

  // Close popup when ESC key is pressed
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showPopup) {
        setShowPopup(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [showPopup]);

  // Hero slider interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Car tabs interval
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCar((prev) => (prev + 1) % cars.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for location cards
  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(prev => ({ ...prev, [index]: true }));
            }, index * 150);
          }
        },
        { threshold: 0.1 }
      );

      if (ref) observer.observe(ref);
      return observer;
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  // Function to handle location navigation
  const handleLocationClick = (locationName) => {
    navigate('/locations', { 
      state: { scrollToLocation: locationName } 
    });
  };

  // Function to handle car discovery - navigates to specific car detail page
  const handleDiscoverClick = () => {
    const currentCar = cars[activeCar];
    navigate(currentCar.route);
  };

  const prevHero = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextHero = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  const prevCar = () =>
    setActiveCar((prev) => (prev === 0 ? cars.length - 1 : prev - 1));
  const nextCar = () => setActiveCar((prev) => (prev + 1) % cars.length);

  const locations = [
    {
      id: 1,
      image: shimoga,
      name: "Shivamogga",
      address: "Solapur - Mangalore Hwy, Vidya Nagar,Shivamogga, Karnataka - 577203",
      phone: "+91 9538416666",
      cityParam: "shivamogga"
    },
    {
      id: 2,
      image: dvg,
      name: "Davanagere",
      address: "Jansi Kia PB Rd, opp. GMIT COLLEGE, Davanagere, Karnataka - 577006",
      phone: "+91 9538551444",
      cityParam: "davanagere"
    },
    {
      id: 3,
      image: ckm,
      name: "Chikkamagaluru",
      address: "Chikmagalur - Kadur Bypass Rd, opp. Brigade Serenity, Chikmagalur, Karnataka - 577102",
      phone: "+91 9364892682",
      cityParam: "chikkamagaluru"
    },
    {
      id: 4,
      image: shimoga,
      name: "Chitradurga",
      address: "Plot No. 74/C, KIADB Industrial Area, Kelakote, Chitradurga, Karnataka - 577501",
      phone: "+91 9364892698",
      cityParam: "chitradurga"
    }
  ];

  return (
    <>
      <div className="hero-slider">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          style={{ width: "100%", height: "auto" }}
        />
        <button className="hero-nav hero-nav-left" onClick={prevHero}>
          <i className="fa fa-chevron-left"></i>
        </button>
        <button className="hero-nav hero-nav-right" onClick={nextHero}>
          <i className="fa fa-chevron-right"></i>
        </button>
      </div>

      <div className="link-section">
        <div className="link-container">
          <div className="link">
            <Link to="/service?tab=test-drive" className="link-button">
              <i className="fa fa-car"></i>
              <h6>Test Drive</h6>
            </Link>
          </div>
          <div className="link">
            <Link to="/service?tab=service-booking" className="link-button">
              <i className="fa fa-cogs"></i>
              <h6>Service Booking</h6>
            </Link>
          </div>
          <div className="link">
            <Link to="/emi-calculator" className="link-button">
              <i className="fa fa-inr"></i>
              <h6>EMI Calculator</h6>
            </Link>
          </div>
        </div>
      </div>

      <section className="recent-vehicle white-bg page-section-ptb car-details">
        <div className="container-xxl">
          <div className="section-title text-center">
            <h2 className="animate-slide-down">EXPLORE KIA CAR RANGE</h2>
          </div>

          <div className="car-tabs">
            <div className="tab-buttons">
              {cars.map((car, index) => (
                <button
                  key={car.id}
                  className={`tab-btn ${activeCar === index ? "active" : ""}`}
                  onClick={() => setActiveCar(index)}
                >
                  {car.name}
                </button>
              ))}
            </div>
            <div className="tab-content">
              {cars.map((car, index) => (
                <div
                  key={car.id}
                  className={`tab-slide ${activeCar === index ? "active" : ""}`}
                >
                  <div className="row">
                    <div className="col-md-8 text-center offset-md-2">
                      <img
                        src={car.image}
                        alt={car.name}
                        className={`car-img ${
                          car.name === "Syros" ? "syros-car" : "large-car"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="kiacarsbtn text-center">
                <ul className="kiacarsbtnul">
                  <li>
                    <button
                      onClick={handleDiscoverClick}
                      className="btn btn-blackj discover-btn"
                    >
                      Discover More
                    </button>
                  </li>
                  <li>
                    <Link 
                      to="/service?tab=e-book"
                      className="btn btn-blackj book-btn"
                    >
                      Book Now
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="welcome-4 page-section-ptb black-bg">
        <div className="container-xxl">
          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="section-title">
                <h2 className="title-main TOLL">SPECIAL OFFERS</h2>
                <h3 className="title-sub">
                  "Drive your dream Kia today with Jhansi Kia's exclusive special offers!"
                </h3>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="offer-container">
                <div className="offer-card">
                  <div className="offer-image-wrapper">
                    <img
                      className="offer-image"
                      src={special}
                      alt="Special Offer"
                    />
                    <div className="offer-overlay">
                      <span className="offer-badge">Limited Time</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="locations-section">
        <div className="locations-container">
          <div className="locations-header">
            <h2 className="title TILL">Our Locations</h2>
            <p className="subtitle">Visit our state-of-the-art facilities across Karnataka</p>
            <div className="separator-container"></div>
          </div>

          <div className="locations-grid">
            {locations.map((location, index) => (
              <div
                key={location.id}
                ref={el => cardRefs.current[index] = el}
                className={`location-card ${isVisible[index] ? 'visible' : ''}`}
              >
                <div className="card-inner">
                  <div className="image-wrapper">
                    <img
                      src={location.image}
                      alt={`Jansi Kia ${location.name}`}
                      className="location-image"
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="location-info">
                    <div className="location-header">
                      <div className="location-city">
                        {location.name}
                      </div>
                      <h5 className="location-name">
                        JANSI KIA
                      </h5>
                    </div>
                    
                    <div className="divider"></div>
                    
                    <div className="service-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                      </svg>
                      <span className="service-badge-text">Sales & Service</span>
                    </div>
                    
                    <div className="location-details">
                      <div className="detail">
                        <div className="icon-circle">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                          </svg>
                        </div>
                        <p className="address">{location.address}</p>
                      </div>
                      
                      <div className="detail">
                        <div className="icon-circle">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                          </svg>
                        </div>
                        <p className="phone">{location.phone}</p>
                      </div>
                    </div>

                    <button 
                      className="directions-button fill"
                      onClick={() => handleLocationClick(location.cityParam)}
                    >
                      <span>View Details</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="background-pattern"></div>
      </section>

      <section className="video-section">
        <div className="video-section-inner">
          <div className="video-header">
            <div className="header-badge">
              <span>Experience Innovation</span>
            </div>
            
            <h2 className="video-heading TILL">
              Know Your KIA
            </h2>
            
            <p className="video-subheading">
              Discover the future of mobility through cutting-edge design, electric innovation, and sustainable performance
            </p>
          </div>

          <div className="video-grid">
            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/uS1f3gsBlvU"
                    title="All New EV9"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">All New EV9</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>

            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/ic6IKFUcdzg"
                    title="Kia EV6"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">Kia EV6</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>

            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/f_4lk4MbWjc"
                    title="Kia Inspiring Drive Program"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">Kia Inspiring Drive Program</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>

            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/HXEgYRNNsRo"
                    title="Kia Connect App"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">Kia Connect App</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>

            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/Hst1tWnC2ow"
                    title="Kia Highlights"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">Kia Highlights</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>

            <div className="video-item">
              <div className="video-card">
                <div className="video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/KEP6ui94r_E"
                    title="Kia Vibing with the wilds"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-caption-wrapper">
                  <h3 className="video-caption">Kia Vibing with the wilds</h3>
                  <div className="caption-bar"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="video-cta">
            <p className="cta-text">Ready to experience the future of driving?</p>
            <Link to="/service?tab=test-drive" className="cta-button-link">
              <button className="cta-button">
                <span>Explore All Models</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popup Component - Will appear after 10 seconds */}
      {showPopup && <JansiKiaPopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default Home;