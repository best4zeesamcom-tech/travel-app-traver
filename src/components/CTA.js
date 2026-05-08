import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import './CTA.css';

function CTA() {
  const handleGetStarted = () => {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cta" id="cta">
      <h2 className="reveal reveal-fade-up">
        Don't Miss The <em>50% Discount</em><br />Explore the Beauty of the World
      </h2>
      <p className="reveal reveal-fade-up">
        Limited-time offers on premium destinations worldwide.
      </p>
      <div className="reveal reveal-scale">
        <button className="btn-fill" onClick={handleGetStarted}>
          <FontAwesomeIcon icon={faPaperPlane} />
          Get Started
        </button>
      </div>
    </section>
  );
}

export default CTA;