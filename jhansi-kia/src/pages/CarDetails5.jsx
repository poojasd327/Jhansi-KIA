import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './CarDetails.css';
import Hero from '../components/hero';

import syrosImage from '../assets/syros-removebg-preview.png';
import whitesyro from "../assets/whitesyro.avif";
import graysyro from "../assets/graysyro.avif";
import darkgraysyro from "../assets/darkgraysyro.avif";
import skysyro from "../assets/skysyro.avif";
import bluesyro from "../assets/bluesyro.avif";
import greensyro from "../assets/greensyro.avif";
import blacksyro from "../assets/blacksyro.avif";

const CarDetails5 = () => {

    const heroContent = {
    title: "Syros",
    subtitle: "Advanced Compact SUV",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "syros" },
  ];

  const { id } = useParams();
  const navigate = useNavigate();
  
  const carId = 5; 
  const selectedCarData = {
    id: carId,
    name: 'Syros',
    image: syrosImage,
    highlights: {
      price: '₹ 8,67,053 - ₹ 19,83,000',
      transmission: '120ps',
      torque: '116 bhp',
      displacement: '1493 cc diesel engine and a 998 cc petrol engine',
      overview: 'A premium compact SUV known for its bold design, advanced technology, and a 5-star Bharat NCAP safety rating. It offers both petrol and diesel engine options, with manual and automatic transmissions available. Key features include a panoramic sunroof, a dual-screen display, ventilated front and rear seats, and Level 2 ADAS in top variants, prioritizing passenger comfort and safety.',
      overviewImage: 'https://jansikia.com/documents/1764830447_d4bbb8cbc620bff964c4.webp',
      videos: [
        'https://www.youtube.com/embed/_LxKA23Os-I'
      ]
    },
    variants: [
      {
        name: 'Smart Plus version ₹8,67,053 Starting MSRP',
        features: [
          '4 Airbags',
          'ESC, ABS, EBD, BA',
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
        name: 'Smart Plus AT version ₹9,89,053 Starting MSRP',
        features: [
          'All features of Smart Plus',
          '6-Speed Automatic Transmission',
          'Paddle Shifters',
          'Drive Mode Select',
          'Hill Hold Control',
          'Traction Control',
          'Electronic Stability Control',
          'Auto-dimming IRVM',
          'Rear Defogger',
          'Steering Mounted Controls',
          'Height Adjustable Driver Seat',
          'Rear AC Vents'
        ]
      },
      {
        name: 'Prestige version ₹11,23,053 Starting MSRP',
        features: [
          'All features of Smart Plus AT',
          'LED Headlamps',
          'LED Tail Lamps',
          '16-inch Alloy Wheels',
          'Push Button Start',
          'Smart Key',
          'Automatic Climate Control',
          'Wireless Charger',
          'Cruise Control',
          'Cooled Glove Box',
          'Ambient Lighting',
          'Leatherette Seats'
        ]
      },
      {
        name: 'Prestige Plus version ₹12,89,053 Starting MSRP',
        features: [
          'All features of Prestige',
          'Panoramic Sunroof',
          'Ventilated Front Seats',
          'Premium Leather Seats',
          '10.25-inch Digital Instrument Cluster',
          '10.25-inch Touchscreen',
          '360-degree Camera',
          'Blind Spot Monitor',
          'Rear Cross Traffic Alert',
          'Front Parking Sensors',
          'Air Purifier',
          'Bose Premium Audio System'
        ]
      },
      {
        name: 'Tech Line version ₹14,56,053 Starting MSRP',
        features: [
          'All features of Prestige Plus',
          'Level 2 ADAS',
          'Adaptive Cruise Control',
          'Lane Keep Assist',
          'Forward Collision Warning',
          'Autonomous Emergency Braking',
          'Traffic Sign Recognition',
          'High Beam Assist',
          'Driver Attention Warning',
          'Ventilated Rear Seats',
          'Powered Driver Seat',
          'Memory Function for Seats & Mirrors'
        ]
      },
      {
        name: 'GT Line version ₹16,89,053 Starting MSRP',
        features: [
          'All features of Tech Line',
          '1.5L Turbo Petrol (150PS)',
          '7-Speed DCT',
          'GT Line Styling Package',
          'Sporty Exterior Accents',
          'Red Brake Calipers',
          'GT Badging',
          'Sport Seats with Red Stitching',
          'Paddle Shifters with Aluminum Finish',
          'Sport Tuned Suspension',
          '18-inch Alloy Wheels',
          'Dual Exhaust Tips'
        ]
      },
      {
        name: 'Limousine version ₹19,83,000 Starting MSRP',
        features: [
          'All features of GT Line',
          'Executive Lounge Package',
          'Premium Nappa Leather',
          'Massage Seats (Front)',
          'Ventilated & Heated All Seats',
          'Panoramic Roof with Sunshade',
          'Premium Sound System',
          'Advanced Parking Assist',
          'Remote Parking via Smart Key',
          'Hands-free Tailgate',
          'Wireless Android Auto & CarPlay',
          '5-star Bharat NCAP Safety Rating'
        ]
      }
    ],
    testimonials: [
      'https://www.youtube.com/embed/_LxKA23Os-I',
      'https://www.youtube.com/embed/abc123test',
      'https://www.youtube.com/embed/xyz456demo'
    ],
    gallery: {
      interior: [
        'https://jansikia.com/documents/1764830447_5a9d8c7b3e2f1d0c9b8a.webp',
        'https://jansikia.com/documents/1764830447_6b0e9d8c7a4f3e2d1c0b.webp',
        'https://jansikia.com/documents/1764830447_7c1f0e9d8b5g4f3e2d1c.webp',
        'https://jansikia.com/documents/1764830447_8d2g1f0e9c6h5g4f3e2.webp',
        'https://jansikia.com/documents/1764830447_9e3h2g1f0d7i6h5g4f.webp',
        'https://jansikia.com/documents/1764830447_0f4i3h2g1e8j7i6h5g.webp'
      ],
      exterior: [
        'https://jansikia.com/documents/1764830447_1g5j4i3h2f9k8j7i6h.webp',
        'https://jansikia.com/documents/1764830447_2h6k5j4i3g0l9k8j7i.webp',
        'https://jansikia.com/documents/1764830447_3i7l6k5j4h1m0l9k8j.webp',
        'https://jansikia.com/documents/1764830447_4j8m7l6k5i2n1m0l9k.webp',
        'https://jansikia.com/documents/1764830447_5k9n8m7l6j3o2n1m0l.webp',
        'https://jansikia.com/documents/1764830447_6l0o9n8m7k4p3o2n1m.webp'
      ]
    },
    faqs: [
      {
        question: 'What is the Bharat NCAP rating of Kia Syros?',
        answer: 'Kia Syros has achieved a 5-star Bharat NCAP safety rating for adult occupant protection and 4-star for child occupant protection, making it one of the safest vehicles in its segment.'
      },
      {
        question: 'What ADAS features are available in Kia Syros?',
        answer: 'Kia Syros offers Level 2 ADAS features including Adaptive Cruise Control, Lane Keep Assist, Forward Collision Warning, Autonomous Emergency Braking, Blind Spot Detection, Rear Cross Traffic Alert, and Driver Attention Warning in top variants.'
      },
      {
        question: 'What engine options are available?',
        answer: 'Kia Syros offers two engine options: a 1.0L Turbo Petrol (120PS) and a 1.5L Turbo Diesel (116PS). Transmission options include 6-speed manual, 6-speed automatic, and 7-speed DCT.'
      },
      {
        question: 'Does Kia Syros have ventilated seats?',
        answer: 'Yes, Kia Syros offers ventilated front seats in Prestige Plus and higher variants, and ventilated rear seats in Tech Line and higher variants, providing comfort in all weather conditions.'
      },
      {
        question: 'What is the boot space in Kia Syros?',
        answer: 'Kia Syros offers 385 liters of boot space, which can be expanded to 1,200 liters with the rear seats folded. The boot is well-shaped and practical for luggage storage.'
      }
    ],
    colors: [
      { 
        name: 'Pearl White', 
        color: '#F8F6F0',
        image: whitesyro
      },
      { 
        name: 'Silver Grey', 
        color: '#C0C0C0',
        image: graysyro
      },
      { 
        name: 'Dark Grey', 
        color: '#414244',
        image: darkgraysyro
      },
      { 
        name: 'Sky Blue', 
        color: '#87CEEB',
        image: skysyro
      },
      { 
        name: 'Ocean Blue', 
        color: '#002395',
        image: bluesyro
      },
      { 
        name: 'Forest Green', 
        color: '#228B22',
        image: greensyro
      },
      { 
        name: 'Midnight Black', 
        color: '#000000',
        image: blacksyro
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
              <p className="car-details-tagline">Advanced Compact SUV</p>
              
              <div className="car-details-specs">
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Price Range</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.price}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Power</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.transmission}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Torque</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.torque}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Engine Options</span>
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
                      <i className="fas fa-bolt"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Power</h4>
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
                      <i className="fas fa-cogs"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Engine Options</h4>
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
            <p>Book a test drive today and experience advanced technology</p>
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

export default CarDetails5;