import React, { useState, useEffect } from 'react';
import './FloatingWidgets.css';

const FloatingWidgets = () => {
  const [showWhatsAppTooltip, setShowWhatsAppTooltip] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Phone number and WhatsApp number
  const phoneNumber = '+919538416666';
  const whatsappNumber = '+919538416666';
  const message = 'Hello, I would like to know more about Jansi KIA cars.';

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // WhatsApp click handler
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  // Phone click handler
  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  // Format phone number for display
  const formatPhoneNumber = (number) => {
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length === 12) {
      return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
    } else if (cleaned.length === 10) {
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return number;
  };

  return (
    <div className="floating-widgets">
      {/* WhatsApp Widget */}
      <div className="whatsapp-widget">
        <button 
          className="whatsapp-button pulse"
          onClick={handleWhatsAppClick}
          onMouseEnter={() => !isMobile && setShowWhatsAppTooltip(true)}
          onMouseLeave={() => !isMobile && setShowWhatsAppTooltip(false)}
          onTouchStart={() => setShowWhatsAppTooltip(true)}
          onTouchEnd={() => setTimeout(() => setShowWhatsAppTooltip(false), 2000)}
          aria-label="Contact on WhatsApp"
        >
          <i className="fab fa-whatsapp whatsapp-icon"></i>
        </button>
        {(showWhatsAppTooltip || isMobile) && (
          <div className="whatsapp-tooltip">
            Message us on WhatsApp
          </div>
        )}
      </div>

      {/* Phone Widget */}
      <div className="phone-widget">
        <button 
          className="phone-button"
          onClick={handlePhoneClick}
          onMouseEnter={() => !isMobile && setShowPhoneTooltip(true)}
          onMouseLeave={() => !isMobile && setShowPhoneTooltip(false)}
          onTouchStart={() => setShowPhoneTooltip(true)}
          onTouchEnd={() => setTimeout(() => setShowPhoneTooltip(false), 2000)}
          aria-label="Call us"
        >
          <i className="fas fa-phone phone-icon"></i>
          <span className="phone-number">
            {formatPhoneNumber(phoneNumber)}
          </span>
        </button>
       
      </div>
    </div>
  );
};

export default FloatingWidgets;