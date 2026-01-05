import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './CarDetails.css';
import Hero from '../components/hero';
// Import Sonet images
import sonetImage from '../assets/sonet.png';
import whitesonet from "../assets/whitesonet.png";
import redsonet from "../assets/redsonet.png";
import bluesonet from "../assets/bluesonet.png";
import graysonet from "../assets/graysonet.png";
import blacksonet from "../assets/blacksonet.png";

const CarDetails1 = () => {
 
 const heroContent = {
    title: "Sonet",
    subtitle: "Experience Excellence on Wheels",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Sonet" },
  ];

 
  const { id } = useParams();
  const navigate = useNavigate();
  
  const carId = 1; // Sonet ID
  const selectedCarData = {
    id: carId,
    name: 'Sonet',
    image: sonetImage,
    highlights: {
      price: '₹ 7,99,900 - ₹ 15,77,900',
      transmission: '114bhp@4000rpm',
      torque: '250Nm@1500-2750rpm',
      displacement: '1493 cc',
      overview: 'The Kia Sonet is a stylish compact SUV offering a feature-rich and premium interior, powerful and refined engine options, and a reasonably comfortable ride. It boasts advanced technology and a host of safety features.',
      overviewImage: 'https://jansikia.com/documents/car/1/overview_1.png',
      videos: [
        'https://www.youtube.com/embed/7sI8IHb_9hw',
        'https://www.youtube.com/embed/RR1571ShtHU'
      ]
    },
    variants: [
      {
        name: 'HTE version ₹7,99,900 Starting MSRP',
        features: [
          '6 Airbags',
          'ESC, HAC, BA, VSM',
          'High line tyre pressure monitor',
          'Advance 10.67 cm (4.2") Color instrument cluster',
          'Halogen Headlamps',
          'Semi Leatherette Seats with All Black Interiors',
          'Rear AC Vent',
          'ISOFIX Child Seat Mounts on Rear Outboard Seats',
          'Electrically Adjustable & Foldable ORVM',
          'LED DRLs',
          'Central Armrest with Cup Holders',
          '4 Speakers Audio System'
        ]
      },
      {
        name: 'HTK version ₹8,95,900 Starting MSRP',
        features: [
          'All features of HTE',
          'UVO Smart 17.78 cm (7") Touchscreen Navigation with Android Auto & Apple CarPlay',
          'Wireless Phone Charger',
          'Automatic Climate Control',
          'Push Button Start with Smart Key',
          'Front Fog Lamps',
          'Chrome Outer Door Handles',
          'Projector Headlamps',
          'Rear Wiper & Washer',
          'Height Adjustable Driver Seat',
          'Cooled Glove Box',
          '6 Speakers Audio System'
        ]
      },
      {
        name: 'HTK Plus version ₹9,98,900 Starting MSRP',
        features: [
          'All features of HTK',
          'LED Headlamps with LED DRLs',
          'LED Tail Lamps',
          'Sunroof',
          'Leatherette Seats',
          'Auto-dimming IRVM',
          'Ventilated Front Seats',
          'Ambient Mood Lighting',
          'Wireless Android Auto & Apple CarPlay',
          'Bose Premium 7-Speaker System',
          'TPMS with Individual Tyre Pressure Display',
          '360° Around View Monitor'
        ]
      },
      {
        name: 'HTX version ₹11,46,900 Starting MSRP',
        features: [
          'All features of HTK Plus',
          '10.25" Digital Instrument Cluster',
          '10.25" Touchscreen Infotainment',
          'Connected Car Technology with 60+ Features',
          'Smart Pure Air Purifier',
          'Ventilated Front & Rear Seats',
          'Heated Front Seats',
          'Panoramic Sunroof',
          'BlueLink Connected Car System',
          'Electronic Stability Control (ESC)',
          'Hill Assist Control (HAC)',
          '6 Airbags (Standard across all variants)'
        ]
      },
      {
        name: 'HTX Plus version ₹13,19,900 Starting MSRP',
        features: [
          'All features of HTX',
          'DCT Automatic Transmission',
          'Drive Mode Select (Eco, Normal, Sport)',
          'Traction Control System',
          'Electronic Parking Brake with Auto Hold',
          'Front & Rear Parking Sensors',
          'Blind View Monitor',
          'Rear Cross Traffic Alert',
          'Smart Cruise Control',
          'Lane Keep Assist',
          'Forward Collision Avoidance Assist',
          'High Beam Assist'
        ]
      },
      {
        name: 'GTX Plus version ₹15,77,900 Starting MSRP',
        features: [
          'All features of HTX Plus',
          '1.0L Turbo GDI Petrol Engine (120PS)',
          '7-Speed DCT',
          'GT Line Styling Package',
          'Red Brake Calipers',
          'GT Badging',
          'Sporty Red Interior Accents',
          'Paddle Shifters',
          'Sport Tuned Suspension',
          '18-inch Alloy Wheels',
          'Michelin Pilot Sport 4 Tyres',
          'Exclusive GT Seats with Red Stitching'
        ]
      }
    ],
    testimonials: [
      'https://www.youtube.com/embed/smn3mDBOUy4',
      'https://www.youtube.com/embed/xVWeRnStdSA',
      'https://www.youtube.com/embed/7sI8IHb_9hw'
    ],
    gallery: {
      interior: [
        'https://jansikia.com/documents/1727094416_9646142d763600f09569.jpg',
        'https://jansikia.com/documents/1727094416_944785bdc3f5fdcdb6a4.jpg',
        'https://jansikia.com/documents/1727094416_ff6fa16278a4ed106931.jpg',
        'https://jansikia.com/documents/1727094416_5d3d48542ccd991af166.jpg',
        'https://jansikia.com/documents/1727094416_92b1bb2708a7d256d780.jpg',
        'https://jansikia.com/documents/1727094416_e44d00ad099e0f7b5d89.jpg'
      ],
      exterior: [
        'https://jansikia.com/documents/1727094416_26de00838e99fec41772.jpg',
        'https://jansikia.com/documents/1727094416_fd6f36d41871a1a2b38d.jpg',
        'https://jansikia.com/documents/1727094416_73440c3a0c9a82dd1bb5.jpg',
        'https://jansikia.com/documents/1727094416_41733e9b91c37654d48e.jpg',
        'https://jansikia.com/documents/1727094416_f8eb202faa69424ab639.jpg',
        'https://jansikia.com/documents/1727094416_1ed39d1f9f01b3c38ae7.jpg'
      ]
    },
    faqs: [
      {
        question: 'How to locate the nearest Kia service centre?',
        answer: 'Please go to our Dealer Locator page and browse for your nearest Kia workshop. You can also call our customer care number 1800-1020-101 for assistance.'
      },
      {
        question: 'How to check fuel efficiency of Kia cars?',
        answer: 'You can check the fuel efficiency of all Kia cars on our website under the specifications section. Real-world mileage may vary based on driving conditions, traffic, and driving style.'
      },
      {
        question: 'Where to check Kia service costs?',
        answer: 'Service costs vary based on model and service type. You can get an estimate from your nearest Kia service centre or check our website for approximate service package costs.'
      },
      {
        question: 'How to avail Kia warranty?',
        answer: 'All new Kia vehicles come with a standard warranty of 3 years/unlimited kilometers. Extended warranty options are also available. Contact your nearest Kia dealership for details.'
      },
      {
        question: 'How to book a test drive for Kia cars?',
        answer: 'You can book a test drive online through our website, visit your nearest Kia dealership, or call our customer care number 1800-1020-101.'
      }
    ],
    colors: [
      { 
        name: 'Black Pearl', 
        color: '#041322',
        image: blacksonet
      },
      { 
        name: 'Gravity Grey', 
        color: '#414244',
        image: graysonet
      },
      { 
        name: 'Imperial Blue', 
        color: '#002395',
        image: bluesonet
      },
      { 
        name: 'Intence Red', 
        color: '#80091B',
        image: redsonet
      },
      { 
        name: 'Pearl White', 
        color: '#F8F6F0',
        image: whitesonet
      }
    ]
  };

  // Only state that depends on user interaction
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('general-information');
  const [expandedVariant, setExpandedVariant] = useState(null);
  const [expandedFaqs, setExpandedFaqs] = useState([]);
  const [galleryFilter, setGalleryFilter] = useState('all');

  // Reset states when component mounts
  useEffect(() => {
    setSelectedColorIndex(0);
    setActiveTab('general-information');
    setExpandedVariant(null);
    setExpandedFaqs([]);
    setGalleryFilter('all');
  }, []);

  // Get current image based on selected color
  const getCurrentImage = useCallback(() => {
    if (!selectedCarData || !selectedCarData.colors || selectedCarData.colors.length === 0) {
      return selectedCarData?.image || '';
    }
    
    const selectedColor = selectedCarData.colors[selectedColorIndex];
    return selectedColor?.image || selectedCarData.image;
  }, [selectedCarData, selectedColorIndex]);

  const handleColorSelect = (index) => {
    setSelectedColorIndex(index);
  }; 

  const toggleVariant = (index) => {
    setExpandedVariant(prev => prev === index ? null : index);
  };

  const toggleFaq = (index) => {
    setExpandedFaqs(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleGalleryImageClick = (imageUrl) => {
    window.open(imageUrl, '_blank');
  };

  const getGalleryImages = () => {
    if (!selectedCarData || !selectedCarData.gallery) return [];
    
    if (galleryFilter === 'all') {
      return [
        ...(selectedCarData.gallery.interior || []),
        ...(selectedCarData.gallery.exterior || [])
      ];
    } else if (galleryFilter === 'interior') {
      return selectedCarData.gallery.interior || [];
    } else {
      return selectedCarData.gallery.exterior || [];
    }
  };

  const selectedVariants = selectedCarData.colors || [];
  const currentImage = getCurrentImage();

  return (<>
  
      <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsContact} />
    <div className="car-details-root">
      {/* Breadcrumb */}
      {/* <div className="car-details-breadcrumb">
        <div className="car-details-container">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/">Cars</Link>
          <span> / </span>
          <span>{selectedCarData.name}</span>
        </div>
      </div> */}

      {/* Car Hero Section */}
      <section className="car-details-hero">
        <div className="car-details-container">
          <div className="car-details-hero-grid">
            <div className="car-details-info">
              <h1 className="car-details-name">{selectedCarData.name}</h1>
              <p className="car-details-tagline">Experience Excellence on Wheels</p>
              
              <div className="car-details-specs">
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Price Range</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.price}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Transmission</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.transmission}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Torque</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.torque}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Displacement</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.displacement}</span>
                </div>
              </div>

              <div className="car-details-actions-wrapper">
                <div className="car-details-actions-row">
                  <div className="car-details-actions-col">
                    <Link to="/service?tab=test-drive" className="car-details-action-btn">
                      <div className="car-details-action-content">
                        <div className="car-details-action-icon-wrapper">
                          <i className="fa fa-car car-details-action-icon"></i>
                        </div>
                        <div className="car-details-action-text-wrapper">
                          <h6 className="car-details-action-label">Test Drive</h6>
                        </div>
                      </div>
                    </Link>
                  </div>
                  
                  <div className="car-details-actions-col">
                    <Link to="/emi-calculator" className="car-details-action-btn">
                      <div className="car-details-action-content">
                        <div className="car-details-action-icon-wrapper">
                          <i className="fa fa-inr car-details-action-icon"></i>
                        </div>
                        <div className="car-details-action-text-wrapper">
                          <h6 className="car-details-action-label">EMI Calculator</h6>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="car-details-image-section">
              <div className="car-details-main-image">
                <img 
                  src={currentImage}
                  alt={selectedCarData.name}
                  className="car-details-img"
                  key={`car-image-${carId}-${selectedColorIndex}`}
                  onError={(e) => {
                    e.target.src = selectedCarData.image;
                  }}
                />
              </div>
              
              <div className="car-details-color-selection">
                <h3 className="car-details-color-title">Available Colors</h3>
                <div className="car-details-color-options">
                  {selectedVariants.map((variant, index) => (
                    <button
                      key={`color-${carId}-${index}`}
                      className={`car-details-color-option ${index === selectedColorIndex ? 'active' : ''}`}
                      onClick={() => handleColorSelect(index)}
                      title={variant.name}
                    >
                      <div className="car-details-color-dot" style={{ backgroundColor: variant.color }}>
                        {index === selectedColorIndex && (
                          <div className="car-details-color-check">
                            <i className="fas fa-check"></i>
                          </div>
                        )}
                      </div>
                      <span className="car-details-color-name">{variant.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="car-details-tabs-section">
        <div className="car-details-container">
          <div className="car-details-tabs-header">
            <button 
              className={`car-details-tab-btn ${activeTab === 'general-information' ? 'active' : ''}`}
              onClick={() => setActiveTab('general-information')}
            >
              Highlights
            </button>
            <button 
              className={`car-details-tab-btn ${activeTab === 'vehicle-overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('vehicle-overview')}
            >
              Variants
            </button>
            <button 
              className={`car-details-tab-btn ${activeTab === 'gallery-options' ? 'active' : ''}`}
              onClick={() => setActiveTab('gallery-options')}
            >
              Gallery
            </button>
            <button 
              className={`car-details-tab-btn ${activeTab === 'electric-options' ? 'active' : ''}`}
              onClick={() => setActiveTab('electric-options')}
            >
              Testimonials
            </button>
            <button 
              className={`car-details-tab-btn ${activeTab === 'faq-options' ? 'active' : ''}`}
              onClick={() => setActiveTab('faq-options')}
            >
              FAQ
            </button>
          </div>

          <div className="car-details-tabs-content">
            {/* Highlights Tab */}
            {activeTab === 'general-information' && (
              <div className="car-details-overview">
                <h3>Overview</h3>
                <p>{selectedCarData.highlights?.overview}</p>
                
                {selectedCarData.highlights?.overviewImage && (
                  <div className="car-details-overview-image">
                    <img src={selectedCarData.highlights.overviewImage} alt={`${selectedCarData.name} overview`} />
                  </div>
                )}

                <div className="car-details-feature-grid">
                  <div className="car-details-feature-card">
                    <div className="car-details-feature-icon">
                      <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Price Range</h4>
                      <p>{selectedCarData.highlights?.price}</p>
                    </div>
                  </div>
                  <div className="car-details-feature-card">
                    <div className="car-details-feature-icon">
                      <i className="fas fa-cogs"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Transmission</h4>
                      <p>{selectedCarData.highlights?.transmission}</p>
                    </div>
                  </div>
                  <div className="car-details-feature-card">
                    <div className="car-details-feature-icon">
                      <i className="fas fa-tachometer-alt"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Torque</h4>
                      <p>{selectedCarData.highlights?.torque}</p>
                    </div>
                  </div>
                  <div className="car-details-feature-card">
                    <div className="car-details-feature-icon">
                      <i className="fas fa-gas-pump"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Displacement</h4>
                      <p>{selectedCarData.highlights?.displacement}</p>
                    </div>
                  </div>
                </div>

                <div className="car-details-videos">
                  <h3>Featured Videos</h3>
                  <div className="car-details-videos-grid">
                    {selectedCarData.highlights?.videos.map((video, index) => (
                      <div key={`video-${carId}-${index}`} className="car-details-video-item">
                        <div className="car-details-video-wrapper">
                          <iframe 
                            src={video}
                            title={`${selectedCarData.name} video ${index + 1}`}
                            allowFullScreen
                          ></iframe>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Variants Tab */}
            {activeTab === 'vehicle-overview' && (
              <div className="car-details-variants">
                <h3>Available Variants</h3>
                {selectedCarData.variants && selectedCarData.variants.length > 0 ? (
                  <div className="car-details-variants-list">
                    {selectedCarData.variants.map((variant, index) => (
                      <div key={`variant-${carId}-${index}`} className="car-details-variant-card">
                        <div 
                          className="car-details-variant-header"
                          onClick={() => toggleVariant(index)}
                        >
                          <h4>{variant.name}</h4>
                          <span className="car-details-toggle-icon">
                            {expandedVariant === index ? '−' : '+'}
                          </span>
                        </div>
                        {expandedVariant === index && (
                          <div className="car-details-variant-features">
                            <ul>
                              {variant.features.map((feature, featureIndex) => (
                                <li key={`feature-${carId}-${index}-${featureIndex}`}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="car-details-no-variants">
                    <p>No vehicle details available.</p>
                  </div>
                )}
              </div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery-options' && (
              <div className="car-details-gallery">
                <h3>Gallery</h3>
                <div className="car-details-gallery-filter">
                  <button 
                    className={`car-details-btn ${galleryFilter === 'all' ? 'car-details-btn-primary' : 'car-details-btn-outline'}`}
                    onClick={() => setGalleryFilter('all')}
                  >
                    All
                  </button>
                  <button 
                    className={`car-details-btn ${galleryFilter === 'interior' ? 'car-details-btn-primary' : 'car-details-btn-outline'}`}
                    onClick={() => setGalleryFilter('interior')}
                  >
                    Interior
                  </button>
                  <button 
                    className={`car-details-btn ${galleryFilter === 'exterior' ? 'car-details-btn-primary' : 'car-details-btn-outline'}`}
                    onClick={() => setGalleryFilter('exterior')}
                  >
                    Exterior
                  </button>
                </div>
                <div className="car-details-gallery-grid">
                  {getGalleryImages().length > 0 ? (
                    getGalleryImages().map((image, index) => (
                      <div 
                        key={`gallery-${carId}-${index}`}
                        className="car-details-gallery-item"
                        onClick={() => handleGalleryImageClick(image)}
                      >
                        <img src={image} alt={`${selectedCarData.name} ${index + 1}`} />
                      </div>
                    ))
                  ) : (
                    <div className="car-details-no-gallery">
                      <p>No gallery images available.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Testimonials Tab */}
            {activeTab === 'electric-options' && (
              <div className="car-details-testimonials">
                <h3>Customer Testimonials</h3>
                <div className="car-details-videos-grid">
                  {selectedCarData.testimonials.length > 0 ? (
                    selectedCarData.testimonials.map((video, index) => (
                      <div key={`testimonial-${carId}-${index}`} className="car-details-video-item">
                        <div className="car-details-video-wrapper">
                          <iframe 
                            src={video}
                            title={`${selectedCarData.name} testimonial ${index + 1}`}
                            allowFullScreen
                          ></iframe>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="car-details-no-testimonials">
                      <p>No testimonials available.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* FAQ Tab */}
            {activeTab === 'faq-options' && (
              <div className="car-details-faq">
                <h3>Frequently Asked Questions</h3>
                <div className="car-details-faq-list">
                  {selectedCarData.faqs.map((faq, index) => (
                    <div key={`faq-${carId}-${index}`} className="car-details-faq-item">
                      <div 
                        className="car-details-faq-question"
                        onClick={() => toggleFaq(index)}
                      >
                        <h4>{faq.question}</h4>
                        <span className="car-details-toggle-icon">
                          {expandedFaqs.includes(index) ? '−' : '+'}
                        </span>
                      </div>
                      {expandedFaqs.includes(index) && (
                        <div className="car-details-faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="car-details-cta">
        <div className="car-details-container">
          <div className="car-details-cta-content">
            <h2>Ready to experience {selectedCarData.name}?</h2>
            <p>Book a test drive today and feel the difference</p>
            <Link 
              to="/service?tab=e-book"
              className="car-details-btn car-details-btn-primary"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default CarDetails1;