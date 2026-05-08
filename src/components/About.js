import React, { useEffect, useRef } from 'react';
import './About.css';

function About() {
  const statsRef = useRef(null);

  useEffect(() => {
    const animateCounters = () => {
      const statNums = statsRef.current.querySelectorAll('.stat-num');
      statNums.forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/(\d+)([K+]?)/);
        if (!match) return;
        const target = parseInt(match[1]);
        const suffix = match[2] || '';
        const span = stat.querySelector('span');
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          stat.innerHTML = Math.floor(current) + suffix + (span ? '<span>+</span>' : '');
        }, 30);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about">
      <div className="about-images">
        <div className="about-img ai1 reveal reveal-fade-right">
          <img src="/assets/t2.jpeg" alt="Mountain travel" />
        </div>
        <div className="about-img ai3 reveal reveal-scale">
          <img src="/assets/t3.jpeg" alt="Nature landscape" />
        </div>
        <div className="about-img ai2 reveal reveal-fade-left">
          <img src="/assets/t4.jpeg" alt="Beach sunset" />
        </div>
      </div>
      <div>
        <div className="section-tag reveal reveal-fade-up">About Us</div>
        <h2 className="section-title reveal reveal-fade-up">
          We Recommend Beautiful<br />Destinations Every Month
        </h2>
        <p className="section-desc reveal reveal-fade-up">
          Choose from hundreds of handpicked destinations with curated travel 
          packages designed for unforgettable experiences.
        </p>
        <div className="stats" ref={statsRef}>
          <div className="stat reveal reveal-fade-up">
            <div className="stat-num">2K<span>+</span></div>
            <div className="stat-label">Happy Explorers</div>
          </div>
          <div className="stat reveal reveal-fade-up">
            <div className="stat-num">100<span>+</span></div>
            <div className="stat-label">Destinations</div>
          </div>
          <div className="stat reveal reveal-fade-up">
            <div className="stat-num">20<span>+</span></div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;