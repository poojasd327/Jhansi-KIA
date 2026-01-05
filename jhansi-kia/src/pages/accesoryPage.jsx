import React, { useState, useEffect } from 'react';
import Accessories from './accessories';

const AccessoryPage = () => {
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API (example)
  useEffect(() => {
    const fetchAccessories = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await fetch('/api/accessories');
        if (!response.ok) {
          throw new Error('Failed to fetch accessories');
        }
        const data = await response.json();
        setAccessoriesData(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching accessories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccessories();
    
    // For demo purposes, simulate API call with timeout
    const timer = setTimeout(() => {
      // In real app, remove this and use actual API
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="accessory-page loading">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading accessories...</p>
          </div>
          <div className="row">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="col-md-4 mb-4">
                <div className="loading-card"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="accessory-page error">
        <div className="container">
          <div className="alert alert-danger text-center">
            <h4>Error Loading Accessories</h4>
            <p>{error}</p>
            <button 
              className="btn btn-primary mt-3"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="accessory-page">
      {/* Optional: Add breadcrumb or additional page content */}
      <div className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Accessories</li>
            </ol>
          </nav>
        </div>
      </div>
      
      {/* Main Accessories Component */}
      <Accessories accessoriesData={accessoriesData} />
      
      {/* Optional: Add newsletter or CTA section */}
      <div className="accessories-cta bg-light py-5 mt-5">
        <div className="container text-center">
          <h3>Can't Find What You're Looking For?</h3>
          <p className="lead mb-4">Contact us for special orders or custom accessories</p>
          <button className="btn btn-primary btn-lg">Contact Sales Team</button>
        </div>
      </div>
    </div>
  );
};

export default AccessoryPage;