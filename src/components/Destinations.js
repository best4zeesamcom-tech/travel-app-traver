import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faStar, faUsers, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-regular-svg-icons';
import './Destinations.css';

function Destinations() {
  const destinations = [
    {
      name: 'Karangan Beach',
      location: 'Labuan Bajo, Indonesia',
      price: '$200',
      rating: '4.4',
      image: '/assets/sea.jpeg'
    },
    {
      name: 'Kepunuh Beach',
      location: 'Bali, Indonesia',
      price: '$250',
      rating: '4.5',
      image: '/assets/sea3.jpeg'
    },
    {
      name: 'Kucubung Beach',
      location: 'Labuan Bajo, Indonesia',
      price: '$350',
      rating: '4.4',
      image: '/assets/sea4.webp'
    },
    {
      name: 'Lumukutan Beach',
      location: 'Natuna, Indonesia',
      price: '$200',
      rating: '4.4',
      image: '/assets/sea5.jpeg'
    },
    {
      name: 'Curuti Beach',
      location: 'Pontianak, Indonesia',
      price: '$250',
      rating: '4.6',
      image: '/assets/sea6.jpeg'
    },
    {
      name: 'Kapuas Beach',
      location: 'Semarang, Indonesia',
      price: '$350',
      rating: '4.4',
      image: '/assets/sea3.jpeg'
    }
  ];

  const handleCardClick = (e) => {
    e.currentTarget.style.transform = 'scale(0.97)';
    setTimeout(() => {
      e.currentTarget.style.transform = '';
    }, 150);
  };

  return (
    <section className="explore" id="destinations">
      <div className="explore-header">
        <div className="section-tag reveal reveal-fade-up">Top Destinations</div>
        <h2 className="section-title reveal reveal-fade-up">
          Let's <em>Explore</em> Your Dream<br />Destination Here
        </h2>
        <p className="section-desc reveal reveal-fade-up">
          Weekly updated recommendations so you always find the perfect spot for your next adventure.
        </p>
      </div>

      <div className="search-bar reveal reveal-scale">
        <div className="search-field">
          <FontAwesomeIcon icon={faMapMarkerAlt} />
          <div className="search-field-inner">
            <label>Location</label>
            <span>Where to?</span>
          </div>
        </div>
        <div className="search-field">
          <FontAwesomeIcon icon={faUsers} />
          <div className="search-field-inner">
            <label>Guests</label>
            <span>How many?</span>
          </div>
        </div>
        <div className="search-field">
          <FontAwesomeIcon icon={faCalendarCheck} />
          <div className="search-field-inner">
            <label>Check In</label>
            <span>Add date</span>
          </div>
        </div>
        <div className="search-field">
          <FontAwesomeIcon icon={faCalendarCheck} />
          <div className="search-field-inner">
            <label>Check Out</label>
            <span>Add date</span>
          </div>
        </div>
        <button className="btn-fill">Get Started</button>
      </div>

      <div className="destinations-grid">
        {destinations.map((dest, index) => (
          <div className="dest-card reveal reveal-fade-up" key={index} onClick={handleCardClick}>
            <div className="dest-card-img">
              <img src={dest.image} alt={dest.name} />
              <div className="dest-rating">
                <FontAwesomeIcon icon={faStar} />
                {dest.rating}
              </div>
            </div>
            <div className="dest-card-body">
              <div>
                <div className="dest-name">{dest.name}</div>
                <div className="dest-loc">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  {dest.location}
                </div>
              </div>
              <div className="dest-price">{dest.price}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="view-more-wrap reveal reveal-fade-up">
        <button className="btn-view-more">
          <FontAwesomeIcon icon={faArrowRight} />
          View More
        </button>
      </div>
    </section>
  );
}

export default Destinations;