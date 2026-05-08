import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebookF, faTwitter } from '@fortawesome/free-brands-svg-icons';
import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand reveal reveal-fade-up">
          <div className="logo">
            <div className="logo-icon">
              <FontAwesomeIcon icon={faPaperPlane} />
            </div>
            Traver
          </div>
          <p>Discover the world's best destinations with curated travel experiences.</p>
          <div className="footer-email">
            <input type="email" placeholder="Your email" />
            <button className="footer-email-btn">
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
        <div className="footer-col reveal reveal-fade-up">
          <h4>About</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>
        <div className="footer-col reveal reveal-fade-up">
          <h4>Company</h4>
          <ul>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#partner">Partner</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        <div className="footer-col reveal reveal-fade-up">
          <h4>Support</h4>
          <ul>
            <li><a href="#account">Account</a></li>
            <li><a href="#support">Support Center</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-col reveal reveal-fade-up">
          <h4>Social</h4>
          <div className="social-icons">
            <div className="social-icon">
              <FontAwesomeIcon icon={faInstagram} />
            </div>
            <div className="social-icon">
              <FontAwesomeIcon icon={faFacebookF} />
            </div>
            <div className="social-icon">
              <FontAwesomeIcon icon={faTwitter} />
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Traver. All rights reserved.</div>
    </footer>
  );
}

export default Footer;