import React from 'react';
import { useEventsData } from '../../data/EventsData';
import './Events.css';

const Events = () => {
  const { eventTypes, contactInfo } = useEventsData();

  return (
    <div className="events-page">
      <section className="events-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">אירועים פרטיים</h2>
            <p className="section-subtitle">שירותי קייטרינג מקצועיים לאירועים מיוחדים</p>
          </div>

          {/* Event Types Grid */}
          <div className="events-grid">
            {eventTypes.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-icon">{event.icon}</div>
                <h3 className="event-name">{event.name}</h3>
                <p className="event-description">{event.description}</p>
                <ul className="event-features">
                  {event.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <div className="event-price">
                  {event.priceRange ? `מחיר החל מ- ${event.priceRange}` : 'מחיר לפי בקשה'}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="events-contact">
            <h3>להזמנות ושאלות</h3>
            <div className="contact-info-grid">
              <div className="contact-info-item">
                <div className="contact-icon">📞</div>
                <div className="contact-content">
                  <h4>טלפון</h4>
                  <p>{contactInfo.phone}</p>
                  <p>{contactInfo.mobile}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">✉️</div>
                <div className="contact-content">
                  <h4>אימייל</h4>
                  <p>{contactInfo.email}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">💬</div>
                <div className="contact-content">
                  <h4>וואטסאפ</h4>
                  <p>{contactInfo.whatsapp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
