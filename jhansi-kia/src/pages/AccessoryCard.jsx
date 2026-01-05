import React from 'react';

const AccessoryCard = ({ 
  image, 
  name, 
  price, 
  category, 
  id,
  onClick 
}) => {
  return (
    <div className="car-item-3">
      {/* Quick View Button */}
      <button className="quick-view-btn" onClick={onClick}>
        QUICK VIEW
      </button>
      
      <div className="team">
        {/* Clickable Image */}
        <div 
          className="team-image" 
          onClick={onClick}
          style={{ cursor: 'pointer' }}
        >
          <img 
            className="img-fluid icon" 
            src={image} 
            alt={name}
            loading="lazy"
            style={{
              width: '100%',
              height: '250px',
              objectFit: 'cover',
              backgroundColor: '#f8f9fa',
              transition: 'transform 0.3s ease'
            }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://via.placeholder.com/300x250/f8f9fa/495057?text=${category}+${id}`;
            }}
          />
        </div>
        
        <div className="team-name">
          <div className="category-badge">
            {category.toUpperCase()}
          </div>
          
          <h6 className="product-name" title={name}>
            {name}
          </h6>
          
          <div className="price-container">
            <span className="price-label">Price:</span>
            <h6 className="product-price">{price}</h6>
          </div>
          
          {/* Add to Cart button removed */}
        </div>
      </div>
    </div>
  );
};

export default AccessoryCard;