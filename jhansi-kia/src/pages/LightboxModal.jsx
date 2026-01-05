import React, { useEffect } from 'react';

const LightboxModal = ({ 
  isOpen, 
  onClose, 
  currentIndex, 
  images, 
  onNext, 
  onPrev 
}) => {
  // Close modal on ESC key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto'; // Restore scrolling
    };
  }, [isOpen, onClose]);

  if (!isOpen || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  return (
    <div 
      className={`lightbox-overlay ${isOpen ? 'active' : ''}`}
      onClick={(e) => {
        // Close if clicking on overlay background
        if (e.target.className === 'lightbox-overlay active') onClose();
      }}
    >
      <div className="lightbox-container">
        {/* Close button */}
        <button className="lightbox-close" onClick={onClose}>
          ✕
        </button>
        
        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <button className="lightbox-nav lightbox-prev" onClick={onPrev}>
              ←
            </button>
            <button className="lightbox-nav lightbox-next" onClick={onNext}>
              →
            </button>
          </>
        )}
        
        {/* Image */}
        <img 
          className="lightbox-image"
          src={currentImage.image}
          alt={currentImage.name}
          loading="eager"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/800x600/ffffff/000000?text=Image+Not+Available';
          }}
        />
        
        {/* Image info */}
        <div className="lightbox-info">
          <h3>{currentImage.name}</h3>
          <p>{currentImage.category ? `Category: ${currentImage.category.toUpperCase()}` : ''}</p>
          <p className="price">₹ {currentImage.price || currentImage.price}</p>
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;