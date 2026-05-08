import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import './Testimonials.css';

function Testimonials() {
  return (
    <section className="testimonial" id="testimonials">
      <div>
        <div className="section-tag reveal reveal-fade-up">Testimonials</div>
        <h2 className="section-title reveal reveal-fade-up">
          What Our Customers<br />Say About Us
        </h2>
        <div className="review-card reveal reveal-fade-right">
          <div className="reviewer">
            <div className="reviewer-avatar">
              <img src="/assets/pro1.webp" alt="Park Tayeng" />
            </div>
            <div>
              <div className="reviewer-name">Park Tayeng</div>
              <div className="reviewer-role">Travel Enthusiast</div>
            </div>
          </div>
          <p className="review-text">
            "Traver made planning our family trip effortless. Beautiful destinations, 
            transparent pricing, and outstanding customer support — we couldn't ask for more."
          </p>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon key={i} icon={faStar} />
            ))}
          </div>
        </div>
      </div>
      <div className="photo-collage">
        <div className="collage-img collage-span-2 reveal reveal-scale">
          <img src="/assets/sea7.jpeg" alt="Travel" />
        </div>
        <div className="collage-img reveal reveal-scale">
          <img src="/assets/sea2.jpeg" alt="Scenery" />
        </div>
        <div className="collage-img reveal reveal-scale">
          <img src="/assets/sea8.jpeg" alt="Beach" />
        </div>
        <div className="collage-img reveal reveal-scale">
          <img src="/assets/sea6.jpeg" alt="Nature" />
        </div>
        <div className="collage-img reveal reveal-scale">
          <img src="/assets/t1.jpeg" alt="Adventure" />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;