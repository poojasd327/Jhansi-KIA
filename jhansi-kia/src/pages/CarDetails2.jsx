import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './CarDetails.css';
import Hero from '../components/hero';

// Import Seltos images
import seltosImage from '../assets/seltos.png';
import whiteseltos from "../assets/whiteseltos.png";
import redseltos from "../assets/redseltos.png";
import blueseltos from "../assets/blueseltos.png";
import grayseltos from "../assets/grayseltos.png";
import blackseltos from "../assets/blackseltos.png";

const CarDetails2 = () => {
   const heroContent = {
    title: "Seltos",
    subtitle: "Premium Compact SUV Experience",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Seltos" },
  ];




  const { id } = useParams();
  const navigate = useNavigate();
  
  const carId = 2; // Seltos ID
  const selectedCarData = {
    id: carId,
    name: 'Seltos',
    image: seltosImage,
    highlights: {
      price: '₹ 10,89,900 - ₹ 20,36,900',
      transmission: '114.41bhp@4000rpm',
      torque: '250Nm@1500-2750rpm',
      displacement: '1493 cc',
      overview: 'The Kia Seltos is among the most popular compact SUVs in India. It offers a blend of style, comfort, features, and performance, making it an appealing choice to those looking for a feature-rich family car with enough space for five.',
      overviewImage: 'https://jansikia.com/documents/car/2/overview_1.png',
      videos: [
        'https://www.youtube.com/embed/6Y5rrHozC-c',
        'https://www.youtube.com/embed/b1TSVIHYVlw'
      ]
    },
    variants: [
      {
        name: 'HTE version ₹10,89,900 Starting MSRP',
        features: [
          '6 Airbags',
          'ESC, VSM, HAC, BAS',
          'Rear Parking Sensors',
          'Projector Headlamps',
          'LED DRLs',
          '17-inch Steel Wheels',
          'Fabric Seats',
          'Manual Air Conditioning',
          '4.2-inch TFT Cluster',
          '8-inch Touchscreen Audio',
          'Android Auto & Apple CarPlay',
          'Tilt & Telescopic Steering'
        ]
      },
      {
        name: 'HTK version ₹12,39,900 Starting MSRP',
        features: [
          'All features of HTE',
          'LED Headlamps',
          'LED Tail Lamps',
          '17-inch Alloy Wheels',
          'Push Button Start',
          'Smart Key with Remote',
          'Automatic Climate Control',
          'Rear AC Vents',
          'Cruise Control',
          'Height Adjustable Driver Seat',
          'Cooled Glove Box',
          'Rear Defogger'
        ]
      },
      {
        name: 'HTK Plus version ₹13,89,900 Starting MSRP',
        features: [
          'All features of HTK',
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
        name: 'HTX version ₹15,49,900 Starting MSRP',
        features: [
          'All features of HTK Plus',
          '10.25-inch Touchscreen',
          '10.25-inch Digital Cluster',
          '360-degree Camera',
          'Blind Spot Monitor',
          'Rear Cross Traffic Alert',
          'Front Parking Sensors',
          'Smart Pure Air Purifier',
          'Power Adjustable Driver Seat',
          'Electrically Foldable ORVMs',
          'Paddle Shifters (DCT)',
          'Drive Modes (Eco, Normal, Sport)'
        ]
      },
      {
        name: 'GTX Plus version ₹17,69,900 Starting MSRP',
        features: [
          'All features of HTX',
          '1.4L Turbo GDI Petrol (140PS)',
          '7-Speed DCT',
          'GT Line Styling',
          'Red Brake Calipers',
          'GT Badging',
          'Sporty Interior Accents',
          '18-inch Alloy Wheels',
          'Ventilated & Heated Seats',
          'Smart Cruise Control',
          'Lane Follow Assist',
          'Forward Collision Avoidance'
        ]
      },
      {
        name: 'X-Line version ₹20,36,900 Starting MSRP',
        features: [
          'All features of GTX Plus',
          'Exclusive X-Line Styling',
          'Two-Tone Roof',
          'Matte Finish Paint',
          'Leather Upholstery',
          'Heads-up Display',
          'Premium Sound System',
          'Advanced ADAS Features',
          'Memory Seats',
          'Ventilated Rear Seats',
          'Hands-free Smart Tailgate',
          'Premium Interior Package'
        ]
      }
    ],
    testimonials: [
      'https://www.youtube.com/embed/6Y5rrHozC-c',
      'https://www.youtube.com/embed/b1TSVIHYVlw',
      'https://www.youtube.com/embed/V8H4b2P9WYY'
    ],
    gallery: {
      interior: [
        'https://jansikia.com/documents/1727094667_475772b75b166510e56f.jpg',
        'https://jansikia.com/documents/1727094667_b9aa233de4da7d151193.jpg',
        'https://jansikia.com/documents/1727094667_d1d232d8f1b1f0fd23f5.jpg',
        'https://jansikia.com/documents/1727094667_f8039c500200c65d6e76.jpg',
        'https://jansikia.com/documents/1727094667_fc0b3bb27aacd71c56e3.jpg',
        'https://jansikia.com/documents/1727094667_d4b727214c82a46398f6.jpg'
      ],
      exterior: [
        'https://jansikia.com/documents/1727094667_19b8ad11f49a9387672d.jpg',
        'https://jansikia.com/documents/1727094667_978e7e4d9e5adf7d8c65.jpg',
        'https://jansikia.com/documents/1727094667_ef2caf5de43768e26b0d.jpg',
        'https://jansikia.com/documents/1727094667_4e0ab2428aa32d3db79b.jpg',
        'https://jansikia.com/documents/1727094667_60111d5bcb5eef75e2de.jpg',
        'https://jansikia.com/documents/1727094667_3e5ffad2cd86bc1a8a44.jpg'
      ]
    },
    faqs: [
      {
        question: 'What is the mileage of Kia Seltos?',
        answer: 'The Kia Seltos petrol manual returns 16.5 kmpl, petrol automatic returns 16 kmpl, diesel manual returns 21 kmpl, and diesel automatic returns 18.2 kmpl as per ARAI certification. Actual mileage may vary.'
      },
      {
        question: 'Does Kia Seltos have ADAS features?',
        answer: 'Yes, the top variants of Kia Seltos (GTX Plus and X-Line) come with advanced ADAS features including Forward Collision Avoidance Assist, Lane Keeping Assist, Smart Cruise Control, and Blind Spot Detection.'
      },
      {
        question: 'What is the boot space of Kia Seltos?',
        answer: 'The Kia Seltos offers 433 liters of boot space, which is sufficient for luggage of 5 passengers. The boot space can be extended by folding the rear seats.'
      },
      {
        question: 'Is there a sunroof in Kia Seltos?',
        answer: 'Yes, Kia Seltos comes with a panoramic sunroof in HTK Plus and higher variants. It adds to the premium feel and airiness of the cabin.'
      },
      {
        question: 'What colors are available for Kia Seltos?',
        answer: 'Kia Seltos is available in 5 dual-tone and 5 monotone colors including Intense Red, Gravity Grey, Imperial Blue, Aurora Black, and Pearl White.'
      }
    ],
    colors: [
      { 
        name: 'Pearl White', 
        color: '#F8F6F0',
        image: whiteseltos
      },
      { 
        name: 'Imperial Blue', 
        color: '#002395',
        image: blueseltos
      },
      { 
        name: 'Gravity Grey', 
        color: '#414244',
        image: grayseltos
      },
      { 
        name: 'Aurora Black', 
        color: '#000000',
        image: blackseltos
      },
      { 
        name: 'Intence Red', 
        color: '#80091B',
        image: redseltos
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
              <p className="car-details-tagline">Premium Compact SUV Experience</p>
              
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
            <p>Book a test drive today and feel the premium difference</p>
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

export default CarDetails2;