import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>שף מקצועי</h3>
            <p>פסטה בעבודת יד • ארנצ'ריני • רביולי</p>
          </div>
          <div className="footer-section">
            <h4>קישורים מהירים</h4>
            <ul>
              <li><Link to="/">בית</Link></li>
              <li><Link to="/about">אודותיי</Link></li>
              <li><Link to="/recipes">מתכונים</Link></li>
              <li><Link to="/videos">סרטונים</Link></li>
              <li><Link to="/products">חנות</Link></li>
              <li><Link to="/events">אירועים</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>עקבו אחרינו</h4>
            <div className="social-links">
              <a href="#" aria-label="פייסבוק">📘</a>
              <a href="#" aria-label="אינסטגרם">📷</a>
              <a href="#" aria-label="וואטסאפ">💬</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 שף מקצועי. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
