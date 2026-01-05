import React from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import "./Footer.css";
import kiaEmoji from "../assets/white kia.jpg";
// Remove these imports - you don't need to import the components here
// import Privacy from "../pages/privacy";
// import Terms from "../pages/terms";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-divider"></div>

      <div className="footer-container">
        <div className="footer-grid">

          <div className="footer-column footer-brand">
            <h2 className="footer-logo">
              JANSI <img src={kiaEmoji} alt="KIA" className="kia-emoji" />
            </h2>
            <div className="footer-logo-line"></div>
          </div>

          <div className="footer-column">
            <h6 className="footer-title">Main Links</h6>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/cars">Cars</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/career">Career</Link></li>
              <li><Link to="/#special-offers">Special Offers</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h6 className="footer-title">Book Now</h6>
            <ul>
              <li><Link to="/service?tab=e-book">Book Now</Link></li>
              <li><Link to="/service?tab=service-booking">Service Booking</Link></li>
              <li><Link to="/service?tab=e-book">E-Book Your KIA</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h6 className="footer-title">Contact</h6>
            <ul>
              <li><a href="mailto:sales@jansikia.in">sales@jansikia.in</a></li>
              <li><a href="tel:+919538416666">+91 95384 16666</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h6 className="footer-title">Support</h6>
            <ul>
              {/* Use Link with path strings */}
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="footer-column footer-social-column">
            <h6 className="footer-title">Follow With Us</h6>
            <div className="footer-socials">
              {/* Facebook */}
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5.004 3.657 9.128 8.438 9.878v-6.987h-2.54v-2.89h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 17.004 22 12z" />
                </svg>
              </a>

              {/* Twitter */}
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013 4.8a4.28 4.28 0 001.32 5.72 4.26 4.26 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.58 8.58 0 012 19.54a12.09 12.09 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2v-.56A8.67 8.67 0 0024 4.56z" />
                </svg>
              </a>

              {/* Correct Instagram */}
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.24 2.43.404a4.92 4.92 0 011.777 1.034 4.92 4.92 0 011.034 1.777c.164.46.348 1.26.404 2.43.058 1.266.07 1.645.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.404 2.43a4.92 4.92 0 01-1.034 1.777 4.92 4.92 0 01-1.777 1.034c-.46.164-1.26.348-2.43.404-1.266.058-1.645.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.43-.404a4.92 4.92 0 01-1.777-1.034 4.92 4.92 0 01-1.034-1.777c-.164-.46-.348-1.26-.404-2.43C2.175 15.747 2.163 15.368 2.163 12s.012-3.584.07-4.85c.056-1.17.24-1.97.404-2.43a4.92 4.92 0 011.034-1.777 4.92 4.92 0 011.777-1.034c.46-.164 1.26-.348 2.43-.404C8.416 2.175 8.796 2.163 12 2.163zm0 1.838c-3.17 0-3.543.012-4.795.069-1.03.046-1.588.212-1.955.354a3.12 3.12 0 00-1.132.737 3.12 3.12 0 00-.737 1.132c-.142.367-.308.925-.354 1.955-.057 1.252-.069 1.625-.069 4.795s.012 3.543.069 4.795c.046 1.03.212 1.588.354 1.955.172.418.396.787.737 1.132.345.345.714.565 1.132.737.367.142.925.308 1.955.354 1.252.057 1.625.069 4.795.069s3.543-.012 4.795-.069c1.03-.046 1.588-.212 1.955-.354a3.12 3.12 0 001.132-.737 3.12 3.12 0 00.737-1.132c.142-.367.308-.925.354-1.955.057-1.252.069-1.625.069-4.795s-.012-3.543-.069-4.795c-.046-1.03-.212-1.588-.354-1.955a3.12 3.12 0 00-.737-1.132 3.12 3.12 0 00-1.132-.737c-.367-.142-.925-.308-1.955-.354-1.252-.057-1.625-.069-4.795-.069zm0 4.838a5.998 5.998 0 110 11.996 5.998 5.998 0 010-11.996zm0 1.838a4.16 4.16 0 100 8.32 4.16 4.16 0 000-8.32zm6.406-3.375a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                </svg>
              </a>

              {/* Correct YouTube */}
              <a href="#" className="social-icon" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M23.498 6.186a2.997 2.997 0 00-2.11-2.11C19.708 3.6 12 3.6 12 3.6s-7.708 0-9.388.476a2.997 2.997 0 00-2.11 2.11C0 8.875 0 12 0 12s0 3.125.502 5.814a2.997 2.997 0 002.11 2.11C4.292 20.4 12 20.4 12 20.4s7.708 0 9.388-.476a2.997 2.997 0 002.11-2.11C24 15.125 24 12 24 12s0-3.125-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 JANSI KIA. Developed by{" "}
          <a href="https://webschedio.com" target="_blank" rel="noreferrer">
            EMOVUR
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;