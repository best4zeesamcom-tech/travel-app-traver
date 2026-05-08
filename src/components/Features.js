import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThLarge, faUserTie, faTicketAlt } from '@fortawesome/free-solid-svg-icons';
import './Features.css';

function Features() {
  const features = [
    {
      icon: faThLarge,
      title: 'Lots of Choices',
      description: 'Extensive selection of destinations with affordable packages tailored to your preferences.'
    },
    {
      icon: faUserTie,
      title: 'Best Tour Guide',
      description: 'Professional, certified guides who bring every destination to life with local expertise.'
    },
    {
      icon: faTicketAlt,
      title: 'Easy Booking',
      description: 'Streamlined booking experience with instant confirmation and flexible cancellation.'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="section-tag reveal reveal-fade-up">What We Offer</div>
      <h2 className="section-title reveal reveal-fade-up">
        Best Features<br />For Your Journey
      </h2>
      <p className="section-desc reveal reveal-fade-up">
        Premium travel services crafted to make every trip seamless, safe, and memorable.
      </p>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card reveal reveal-fade-up" key={index}>
            <div className="feature-icon">
              <FontAwesomeIcon icon={feature.icon} />
            </div>
            <div className="feature-title">{feature.title}</div>
            <div className="feature-desc">{feature.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;