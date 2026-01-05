import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './CarDetails.css';
import Hero from '../components/hero';

// Import Carens images
import carensImage from '../assets/carens.png';
import bluecarens from "../assets/bluecarens.png";
import graycarens from "../assets/graycarens.png";
import blackcarens from "../assets/blackcarens.png";
import whitecarens from "../assets/whitecarenss.png";
import redcaren from "../assets/redcaren.png";

const CarDetails3 = () => {
     const heroContent = {
    title: "Carens",
    subtitle: "Premium Family MPV",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Carens" },
  ];
    
  const { id } = useParams();
  const navigate = useNavigate();
  
  const carId = 3; // Carens ID
  const selectedCarData = {
    id: carId,
    name: 'Carens',
    image: carensImage,
    highlights: {
      price: '₹ 10,51,900 - ₹ 19,94,900',
      transmission: '114bhp@4000rpm',
      torque: '250Nm@1500-2750rpm',
      displacement: '1493 cc',
      overview: 'The three-row Carens is commendable for its good comfort and convenience features. It offers potential buyers a practical cabin with premium equipment, strong engine performance, automatic convenience, and remarkable ride quality.',
      overviewImage: 'https://jansikia.com/documents/car/3/overview_1.png',
      videos: [
        'https://www.youtube.com/embed/UkIofl7T3qw',
        'https://www.youtube.com/embed/hQmn8HRjO5A'
      ]
    },
    variants: [
      {
        name: 'Premium version ₹10,51,900 Starting MSRP',
        features: [
          '6 Airbags',
          'ESC, VSM, HAC',
          'Rear Parking Sensors',
          'Halogen Headlamps',
          'LED DRLs',
          '16-inch Steel Wheels',
          'Fabric Seats',
          'Manual Air Conditioning',
          '8-inch Touchscreen',
          'Android Auto & Apple CarPlay',
          '4 Speakers',
          'Tilt Steering'
        ]
      },
      {
        name: 'Prestige version ₹12,19,900 Starting MSRP',
        features: [
          'All features of Premium',
          'LED Headlamps',
          'LED Tail Lamps',
          '16-inch Alloy Wheels',
          'Push Button Start',
          'Smart Key',
          'Automatic Climate Control',
          'Rear AC with Blower Control',
          'Cruise Control',
          'Height Adjustable Driver Seat',
          'Cooled Glove Box',
          'Rear Defogger with Timer'
        ]
      },
      {
        name: 'Prestige Plus version ₹13,79,900 Starting MSRP',
        features: [
          'All features of Prestige',
          'Panoramic Sunroof',
          'Ventilated Front Seats',
          'Leatherette Seats',
          'Wireless Charger',
          'Ambient Lighting',
          'Auto-dimming IRVM',
          'Bose Premium 8-Speaker System',
          'UVO Connected Car Tech',
          'TPMS',
          'Front Fog Lamps',
          'Chrome Exterior Accents'
        ]
      },
      {
        name: 'Luxury version ₹15,39,900 Starting MSRP',
        features: [
          'All features of Prestige Plus',
          '10.25-inch Touchscreen',
          'Digital Instrument Cluster',
          '360-degree Camera',
          'Blind Spot Monitor',
          'Rear Cross Traffic Alert',
          'Front Parking Sensors',
          'Air Purifier with Virus Protection',
          'Power Adjustable Driver Seat',
          'Electrically Foldable ORVMs',
          'Paddle Shifters',
          'Drive Modes'
        ]
      },
      {
        name: 'Luxury Plus version ₹17,29,900 Starting MSRP',
        features: [
          'All features of Luxury',
          '1.4L Turbo GDI Petrol (140PS)',
          '7-Speed DCT',
          'Premium Nappa Leather Seats',
          'Ventilated & Heated Front Seats',
          'Ventilated 2nd Row Captain Seats',
          'Powered Tailgate',
          'Smart Cruise Control',
          'Lane Keep Assist',
          'Forward Collision Avoidance',
          'High Beam Assist',
          '18-inch Alloy Wheels'
        ]
      },
      {
        name: 'Limousine version ₹19,94,900 Starting MSRP',
        features: [
          'All features of Luxury Plus',
          'Executive Lounge Seating',
          'Captain Seats in 2nd Row',
          'First Class Ottoman Seats',
          'Premium Audio System',
          'Dual Panoramic Sunroofs',
          'Premium Interior Package',
          'Advanced ADAS Features',
          'Memory Seats',
          'Massage Seats',
          'Hands-free Smart Tailgate',
          'Executive Package'
        ]
      }
    ],
    testimonials: [
      'https://www.youtube.com/embed/UkIofl7T3qw',
      'https://www.youtube.com/embed/hQmn8HRjO5A',
      'https://www.youtube.com/embed/VZ1vVpNnA1g'
    ],
    gallery: {
      interior: [
        'https://jansikia.com/documents/1727095006_2c2af477dce2f8ba26ee.jpg',
        'https://jansikia.com/documents/1727095006_e5be4393d5d95a2d2e3c.jpg',
        'https://jansikia.com/documents/1727095006_d4b354dd37f3cc0879aa.jpg',
        'https://jansikia.com/documents/1727095006_12250e6d1e19919a7b2a.jpg',
        'https://jansikia.com/documents/1727095006_53a7efd8e7b178b95b67.jpg',
        'https://jansikia.com/documents/1727095006_9024447bc18c3afec3f0.jpg'
      ],
      exterior: [
        'https://jansikia.com/documents/1727095006_c99c1978d2004012e59f.jpg',
        'https://jansikia.com/documents/1727095006_d03048d0327a70791d13.jpg',
        'https://jansikia.com/documents/1727095006_c558337ad391276b0eb3.jpg',
        'https://jansikia.com/documents/1727095006_6948a367c9cbcb098b73.jpg',
        'https://jansikia.com/documents/1727095006_51209a9f54b91e03f979.jpg',
        'https://jansikia.com/documents/1727095006_bcd6af8952718da6a6cb.jpg'
      ]
    },
    faqs: [
      {
        question: 'How many seats does Kia Carens have?',
        answer: 'Kia Carens is available in both 6-seater (2+2+2) and 7-seater (2+3+2) configurations. The 6-seater variant features captain seats in the second row for added comfort.'
      },
      {
        question: 'What is the boot space in Kia Carens?',
        answer: 'Kia Carens offers 216 liters of boot space with all seats up, which can be expanded to 1,032 liters with the third row folded, and 2,190 liters with both rear rows folded.'
      },
      {
        question: 'Does Kia Carens have ADAS features?',
        answer: 'Yes, the top variants of Kia Carens (Luxury Plus and Limousine) come with advanced ADAS features including Forward Collision Avoidance, Lane Keeping Assist, Smart Cruise Control, and Blind Spot Detection.'
      },
      {
        question: 'What engine options are available in Kia Carens?',
        answer: 'Kia Carens offers three engine options: 1.5L petrol (115PS), 1.4L turbo-petrol (140PS), and 1.5L diesel (115PS). Transmission options include 6-speed manual, 6-speed automatic, and 7-speed DCT.'
      },
      {
        question: 'Is Kia Carens good for family use?',
        answer: 'Yes, Kia Carens is excellent for family use with its spacious 3-row seating, premium features, good safety rating, and comfortable ride quality. It offers the practicality of an MPV with SUV-like styling.'
      }
    ],
    colors: [
      { 
        name: 'Imperial Blue', 
        color: '#002395',
        image: bluecarens
      },
      { 
        name: 'Gravity Grey', 
        color: '#414244',
        image: graycarens
      },
      { 
        name: 'Aurora Black', 
        color: '#000000',
        image: blackcarens
      },
      { 
        name: 'Pearl White', 
        color: '#F8F6F0',
        image: whitecarens
      },
      { 
        name: 'Intence Red', 
        color: '#80091B',
        image: redcaren
      }
    ]
  };

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('general-information');
  const [expandedVariant, setExpandedVariant] = useState(null);
  const [expandedFaqs, setExpandedFaqs] = useState([]);
  const [galleryFilter, setGalleryFilter] = useState('all');

  useEffect(() => {
    setSelectedColorIndex(0);
    setActiveTab('general-information');
    setExpandedVariant(null);
    setExpandedFaqs([]);
    setGalleryFilter('all');
  }, []);

  const getCurrentImage = useCallback(() => {
    if (!selectedCarData.colors || selectedCarData.colors.length === 0) {
      return selectedCarData.image;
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
    if (!selectedCarData.gallery) return [];
    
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
              <p className="car-details-tagline">Premium Family MPV</p>
              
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
            <p>Book a test drive today and feel the family comfort</p>
            <Link 
              to="/service?tab=e-book"
              className="car-details-btn car-details-btn-primary"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div></>
  );
};

export default CarDetails3;