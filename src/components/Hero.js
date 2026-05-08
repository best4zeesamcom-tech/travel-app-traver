import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobeAmericas, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons';
import './Hero.css';

function Hero() {
  const handleGetStarted = () => {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-label reveal reveal-fade-up">
          <FontAwesomeIcon icon={faGlobeAmericas} />
          Explore the World
        </div>
        <h1 className="reveal reveal-fade-up">
          Discover The<br />Best <span>Destinations</span><br />In The World
        </h1>
        <p className="hero-desc reveal reveal-fade-up">
          Find your dream destinations with curated recommendations, exclusive deals, 
          and seamless booking for unforgettable family adventures.
        </p>
        <div className="hero-form reveal reveal-fade-up">
          <div className="hero-form-field">
            <FontAwesomeIcon icon={faMapMarkerAlt} />
            <input type="text" placeholder="Where are you going?" />
          </div>
          <div className="hero-divider"></div>
          <div className="hero-form-field">
            <FontAwesomeIcon icon={faCalendarAlt} />
            <input type="text" placeholder="Add dates" />
          </div>
          <button className="btn-fill" onClick={handleGetStarted}>Get Started</button>
        </div>
      </div>

      <div className="hero-images">
        <div className="hero-img hero-img-main reveal reveal-scale">
          <img src="/assets/hot-air.jpeg" alt="Hot air balloons" />
          <div className="badge">
            <div className="badge-dot"></div>
            100+ Destinations
          </div>
        </div>
        <div className="hero-img hero-img-top-right reveal reveal-scale">
          <img src="/assets/sea.jpeg" alt="Tropical beach" />
          <div className="badge badge-orange">
            <div className="badge-dot-white"></div>
            100% Verified
          </div>
        </div>
        <div className="hero-img hero-img-bottom reveal reveal-scale">
          <img src="/assets/sea2.jpeg" alt="Tropical beach" />
        </div>
      </div>
    </section>
  );
}

export default Hero;