// src/components/TopHeader.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./topHeader.css";

const TopHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  // Sticky header effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close mobile menu on ESC key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, []);

  return (
    <>
      <header className={`top-header ${isSticky ? "sticky" : ""}`}>
        {/* LEFT / BRAND */}
        <div className="top-left-brand">
          <span className="brand-city">JANSI </span>
          <img src="/kia-logo.png" alt="KIA Logo" className="log" />
        </div>

        {/* CENTER / MENU */}
        <nav className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <ul className="header-menu">
            <li>
              <Link to="/">
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="/cars">
                <span>Cars</span>
              </Link>
            </li>
            <li>
              <Link to="/service">
                <span>Service</span>
              </Link>
            </li>
            <li>
              <Link to="/career">
                <span>Career</span>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <span>Contact</span>
              </Link>
            </li>
            <li>
              <Link to="/accessories">
                <span>Accessories</span>
              </Link>
            </li>
          </ul>

          {/* Mobile Contact Info */}
          <div className="mobile-contact-info">
            <a href="tel:+919876543210" className="icon-text mobile-icon">
              <i className="fa-solid fa-phone"></i>
              +91 9538416666
            </a>
            <Link to="/locations" className="icon-text mobile-icon">
              <i className="fa-solid fa-location-dot"></i>
              Find Us
            </Link>
          </div>
        </nav>

        {/* RIGHT / CONTACT & HAMBURGER */}
        <div className="top-right-wrapper">
          {/* Desktop Contact */}
          <div className="desktop-contact">
            <a href="tel:+919876543210" className="icon-text">
              <i className="fa-solid fa-phone"></i>
              +91 9538416666
            </a>
            <Link to="/locations" className="icon-text">
              <i className="fa-solid fa-location-dot"></i>
              Find Us
            </Link>
          </div>

          {/* Hamburger Menu Button */}
          <button 
            className={`hamburger ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      
      {/* Add spacer so content starts after header */}
      <div className="header-spacer"></div>
      
      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="menu-overlay"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default TopHeader;