import React, { useEffect, useState } from 'react';
import './preloader.css';

const Preloader = ({ duration = 3000, onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    // Complete preloader after duration
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onComplete) onComplete();
    }, duration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [duration, onComplete]);

  if (!isLoading) return null;

  return (
    <div className="preloader">
      <div className="preloader-content">
        {/* Brand Name */}
        <div className="brand-name">
          <span className="brand-text">JANSI</span>
          <span className="brand-accent">KIA</span>
        </div>
        
        {/* Animated Circles */}
        <div className="loader-circles">
          <div className="outer-ring">
            <div className="middle-ring">
              <div className="inner-ring">
                <div className="core-dot"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Loading Text */}
        <div className="loading-indicator">
          <span className="loading-text">Loading</span>
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="progress-wrapper">
          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>
          <div className="progress-percent">{Math.round(Math.min(progress, 100))}%</div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;