import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './CarDetails.css';
import Hero from '../components/hero';
// Import EV6 images
import ev6Image from '../assets/EV6.png';
import redev from "../assets/redev.png";
import blueev from "../assets/blueev.png";
import whiteev from "../assets/whiteev.png";
import grayev from "../assets/grayev.png";
import blackev from "../assets/blackev.png";

const CarDetails4 = () => {

     const heroContent = {
    title: "EV6 Electric",
    subtitle: "The Future of Electric Driving",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "EV6 Electric" },
  ];

  const { id } = useParams();
  const navigate = useNavigate();
  
  const carId = 4; // EV6 ID
  const selectedCarData = {
    id: carId,
    name: 'EV6 Electric',
    image: ev6Image,
    highlights: {
      price: '₹ 60,96,900 - ₹ 65,96,900',
      transmission: '320.55bhp',
      torque: '605Nm',
      displacement: '77.4 kWh',
      range: '708 km (ARAI)',
      overview: 'The price of Kia EV6, a 5 seater SUV, ranges from Rs. 64.41 - 69.65 Lakh. It is available in 2 variants and a choice of 1 transmission: Automatic. EV6 has an NCAP rating of 5 stars and comes with 8 airbags. Kia EV6 has a ground clearance of 178 mm and is available in 5 colours. Users have reported a driving range of 708 km for EV6.',
      overviewImage: 'https://jansikia.com/documents/car/4/overview_1.png',
      videos: [
        'https://www.youtube.com/embed/0z6zcR8UnxA',
        'https://www.youtube.com/embed/C2SgF0oRcYQ'
      ]
    },
    variants: [
      {
        name: 'EV6 GT-Line RWD ₹60,96,900',
        features: [
          '77.4 kWh Battery Pack',
          '229 PS / 350 Nm RWD',
          '0-100 km/h in 7.3 seconds',
          '708 km ARAI Certified Range',
          '800V Ultra-fast Charging',
          '10-80% in 18 minutes',
          '8 Airbags',
          'Advanced Driver Assistance Systems',
          '12.3-inch Digital Cluster',
          '12.3-inch Touchscreen',
          'Augmented Reality HUD',
          'Meridian Premium Audio System'
        ]
      },
      {
        name: 'EV6 GT-Line AWD ₹63,96,900',
        features: [
          'All features of RWD variant',
          '325 PS / 605 Nm AWD',
          '0-100 km/h in 5.2 seconds',
          'Electric All-Wheel Drive',
          'Drift Mode',
          'GT Mode for Sporty Performance',
          'Electronic Limited Slip Differential',
          'Performance Brake System',
          '20-inch Alloy Wheels',
          'Michelin Pilot Sport 4 Tyres',
          'Red Brake Calipers',
          'GT-Line Exterior Styling'
        ]
      },
      {
        name: 'EV6 GT ₹65,96,900',
        features: [
          'All features of GT-Line AWD',
          '585 PS / 740 Nm',
          '0-100 km/h in 3.5 seconds',
          'Top Speed 260 km/h',
          'Electronic Control Suspension',
          'E-LSD with Torque Vectoring',
          'GT Bucket Seats',
          'Suede & Leather Interior',
          'Carbon Fiber Accents',
          'Head-up Display with GT Mode',
          '360-degree Camera System',
          'Premium Sound System'
        ]
      }
    ],
    testimonials: [
      'https://www.youtube.com/embed/0z6zcR8UnxA',
      'https://www.youtube.com/embed/C2SgF0oRcYQ',
      'https://www.youtube.com/embed/PZ2FZdM8o0M'
    ],
    gallery: {
      interior: [
        'https://jansikia.com/documents/1727095232_6a139d64b5d8df8da81a.jpg',
        'https://jansikia.com/documents/1727095232_540153b6d8e00ad8bfe5.jpg',
        'https://jansikia.com/documents/1727095232_398ce88dff764d7fdb5c.jpg',
        'https://jansikia.com/documents/1727095232_bc39b3f224ef856d2be3.jpg',
        'https://jansikia.com/documents/1727095232_927eec5c25288f6f9b37.jpg',
        'https://jansikia.com/documents/1727095232_bf80d74b03d2dbf1d8a4.jpg'
      ],
      exterior: [
        'https://jansikia.com/documents/1727095232_7341c0f0e94d160c8375.jpg',
        'https://jansikia.com/documents/1727095232_00f4b63e5f85b4150a4e.jpg',
        'https://jansikia.com/documents/1727095232_8f38181c9c24b1a97b74.jpg',
        'https://jansikia.com/documents/1727095232_209e68e7f168a3ec1211.jpg',
        'https://jansikia.com/documents/1727095232_d9d4204a775bddb8e5b7.jpg',
        'https://jansikia.com/documents/1727095232_afc77dfd246607ff594d.jpg'
      ]
    },
    faqs: [
      {
        question: 'What is the charging time for Kia EV6?',
        answer: 'Kia EV6 supports ultra-fast charging (800V) that can charge from 10-80% in just 18 minutes using a 350kW charger. With a 50kW DC charger, it takes about 73 minutes, and with a 11kW AC charger, it takes about 7 hours 20 minutes for a full charge.'
      },
      {
        question: 'What is the real-world range of Kia EV6?',
        answer: 'While the ARAI certified range is 708 km, real-world range varies between 450-550 km depending on driving conditions, weather, and driving style. The car has different driving modes that optimize range.'
      },
      {
        question: 'Does Kia EV6 have vehicle-to-load (V2L) feature?',
        answer: 'Yes, Kia EV6 comes with Vehicle-to-Load (V2L) functionality that can supply up to 3.6kW of power. You can charge other electric devices, power appliances, or even charge another EV using this feature.'
      },
      {
        question: 'What warranty does Kia EV6 come with?',
        answer: 'Kia EV6 comes with an 8-year/1,60,000 km warranty on the battery pack and a 3-year/unlimited km warranty on the vehicle. Extended warranty options are also available.'
      },
      {
        question: 'Is home charging installation provided?',
        answer: 'Yes, Kia provides home charging installation support. They offer a 7.2kW AC wallbox charger that can be installed at your home or office. Installation is handled by certified electricians.'
      }
    ],
    colors: [
      { 
        name: 'Runway Red', 
        color: '#CC0000',
        image: redev
      },
      { 
        name: 'Yacht Blue', 
        color: '#1E3A8A',
        image: blueev
      },
      { 
        name: 'Snow White Pearl', 
        color: '#F8F6F0',
        image: whiteev
      },
      { 
        name: 'Gravity Grey', 
        color: '#414244',
        image: grayev
      },
      { 
        name: 'Aurora Black', 
        color: '#000000',
        image: blackev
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
              <p className="car-details-tagline">The Future of Electric Driving</p>
              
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
                  <span className="car-details-spec-label">Battery</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.displacement}</span>
                </div>
                <div className="car-details-spec-item">
                  <span className="car-details-spec-label">Range</span>
                  <span className="car-details-spec-value">{selectedCarData.highlights?.range}</span>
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
                      <i className="fas fa-battery-full"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Battery</h4>
                      <p>{selectedCarData.highlights?.displacement}</p>
                    </div>
                  </div>
                  <div className="car-details-feature-card">
                    <div className="car-details-feature-icon">
                      <i className="fas fa-road"></i>
                    </div>
                    <div className="car-details-feature-content">
                      <h4>Range</h4>
                      <p>{selectedCarData.highlights?.range}</p>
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
            <p>Book a test drive today and feel the electric revolution</p>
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

export default CarDetails4;