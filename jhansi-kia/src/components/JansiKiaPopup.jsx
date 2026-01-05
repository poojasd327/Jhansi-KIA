import { useState, useEffect } from 'react';

export default function JansiKiaPopup({ onClose }) {
  const [isOpen, setIsOpen] = useState(true);
  const [title, setTitle] = useState('Mr');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    brand: '',
    service: '',
    location: '',
    dateTime: ''
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ['name', 'phone', 'email', 'brand', 'service'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in: ${missingFields.join(', ')}`);
      return;
    }
    
    console.log('Form submitted:', { title, ...formData });
    alert('Booking submitted successfully!');
    handleClose();
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
  };

  // If popup is closed, don't render anything
  if (!isOpen) {
    return null;
  }

  return (
    <div style={styles.popupOverlay}>
      <div style={styles.popupContent}>
        <div style={styles.glassShine}></div>
        <div style={{...styles.lightOrb, ...styles.lightOrb1}}></div>
        <div style={{...styles.lightOrb, ...styles.lightOrb2}}></div>
        
        <button 
          style={styles.closeBtn} 
          onClick={handleClose} 
          aria-label="Close"
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'rotate(90deg) scale(1.1)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
          }}
        >
          <div style={styles.closeBtnBefore}></div>
          <div style={styles.closeBtnAfter}></div>
        </button>
        
        <div style={styles.contentWrapper}>
          <div style={styles.headerSection}>
            <h1 style={styles.logoText}>JANSI KIA</h1>
            <div style={styles.logoDivider}></div>
            <p style={styles.logoSubtext}>Premium Automobiles</p>
          </div>

          <div style={styles.formContainer}>
            <div style={styles.inputGroup}>
              <div style={styles.nameRow}>
                <div style={styles.titleSelect}>
                  <select 
                    style={styles.selectField}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Ms">Ms</option>
                    <option value="Dr">Dr</option>
                  </select>
                </div>
                <div style={styles.nameInput}>
                  <input 
                    type="text" 
                    style={styles.inputField}
                    placeholder="Enter Your Name *" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <div style={styles.twoColRow}>
                <div style={styles.col50}>
                  <input 
                    type="tel" 
                    style={styles.inputField}
                    placeholder="Phone Number *" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div style={styles.col50}>
                  <input 
                    type="email" 
                    style={styles.inputField}
                    placeholder="Email Address *" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <div style={styles.twoColRow}>
                <div style={styles.col50}>
                  <select 
                    style={styles.selectField}
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose Your Brand *</option>
                    <option value="sonet">Sonet</option>
                    <option value="seltos">Seltos</option>
                    <option value="carnival">Carnival</option>
                    <option value="ev6">EV6 Electric</option>
                    <option value="sportage">Sportage</option>
                  </select>
                </div>
                <div style={styles.col50}>
                  <select 
                    style={styles.selectField}
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Service *</option>
                    <option value="test-drive">Book Test Drive</option>
                    <option value="book-car">Book a Car</option>
                    <option value="service">Book Service</option>
                    <option value="finance">Finance Inquiry</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <div style={styles.twoColRow}>
                <div style={styles.col50}>
                  <select 
                    style={styles.selectField}
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                  >
                    <option value="">Preferred Location</option>
                    <option value="shimogga">Shimogga</option>
                    <option value="chitradurga">Chitradurga</option>
                    <option value="chikmagalur">Chikmagalur</option>
                    <option value="davangere">Davangere</option>
                  </select>
                </div>
                <div style={styles.col50}>
                  <input 
                    type="datetime-local" 
                    style={{...styles.inputField, ...styles.datetimeInput}}
                    name="dateTime"
                    value={formData.dateTime}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <button 
              type="button"
              style={styles.submitBtn}
              onClick={handleSubmit}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.4)';
                e.currentTarget.style.background = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
                e.currentTarget.style.background = '#f5f5f5';
              }}
            >
              Submit Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  popupOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.92)',
    backdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
    overflowY: 'auto',
  },
  popupContent: {
    background: 'rgba(20, 20, 20, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05) inset',
    backdropFilter: 'blur(20px)',
    maxWidth: '420px',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    borderRadius: '12px',
  },
  glassShine: {
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent)',
    pointerEvents: 'none',
    animation: 'shine 5s infinite',
  },
  lightOrb: {
    position: 'absolute',
    borderRadius: '50%',
    filter: 'blur(60px)',
    opacity: 0.15,
    pointerEvents: 'none',
    animation: 'float 8s ease-in-out infinite',
  },
  lightOrb1: {
    width: '200px',
    height: '200px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3), transparent)',
    top: '-50px',
    right: '-50px',
  },
  lightOrb2: {
    width: '150px',
    height: '150px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.2), transparent)',
    bottom: '-30px',
    left: '-30px',
    animationDelay: '4s',
  },
  contentWrapper: {
    padding: '28px 24px 24px',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    zIndex: 10,
  },
  closeBtnBefore: {
    position: 'absolute',
    width: '14px',
    height: '1.5px',
    background: '#ffffff',
    transform: 'rotate(45deg)',
  },
  closeBtnAfter: {
    position: 'absolute',
    width: '14px',
    height: '1.5px',
    background: '#ffffff',
    transform: 'rotate(-45deg)',
  },
  headerSection: {
    marginBottom: '20px',
    textAlign: 'center',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: 900,
    color: '#ffffff',
    margin: '0',
    letterSpacing: '4px',
    textTransform: 'uppercase',
  },
  logoDivider: {
    width: '50px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent)',
    margin: '8px auto',
  },
  logoSubtext: {
    fontSize: '9px',
    color: '#999999',
    margin: '0',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: '12px',
  },
  nameRow: {
    display: 'flex',
    gap: '8px',
  },
  titleSelect: {
    width: '20%',
  },
  nameInput: {
    width: '80%',
  },
  twoColRow: {
    display: 'flex',
    gap: '8px',
  },
  col50: {
    width: '50%',
  },
  inputField: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '6px',
    fontSize: '13px',
    background: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    color: '#ffffff',
  },
  selectField: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '6px',
    fontSize: '13px',
    background: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    color: '#ffffff',
    appearance: 'none',
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='white' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    paddingRight: '32px',
    cursor: 'pointer',
  },
  datetimeInput: {
    colorScheme: 'dark',
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    background: '#f5f5f5',
    color: '#000000',
    border: 'none',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 800,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    marginTop: '8px',
  },
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    @keyframes shine {
      0% { left: -100%; }
      50%, 100% { left: 100%; }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0) scale(1);
      }
      50% {
        transform: translateY(-10px) scale(1.05);
      }
    }
  `;
  document.head.appendChild(style);
}