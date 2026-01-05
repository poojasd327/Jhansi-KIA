import React from 'react';

const ImageLoader = ({ imageNumber, category, className, alt, ...props }) => {
  // Try to load image from assets folder
  const loadImage = () => {
    try {
      // Method 1: Using require (for webpack)
      // return require(`../assets/${imageNumber}.jpg`);
      
      // Method 2: Using dynamic import (for newer React)
      // const image = await import(`../assets/${imageNumber}.jpg`);
      // return image.default;
      
      // Method 3: Direct path (make sure assets are in public folder or served correctly)
      return `/assets/${imageNumber}.jpg`;
    } catch (error) {
      // Return placeholder if image not found
      return `https://via.placeholder.com/300x200/4A6572/FFFFFF?text=${category}+${imageNumber}`;
    }
  };

  return (
    <img
      src={loadImage()}
      alt={alt || `${category} accessory ${imageNumber}`}
      className={className}
      {...props}
    />
  );
};

export default ImageLoader;