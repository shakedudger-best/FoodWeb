import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h2 className="hero-title">פסטה איטלקית בעבודת יד</h2>
            <p className="hero-subtitle">שף מקצועי • ארנצ'ריני • רביולי • פסטה טרייה</p>
            <p className="hero-description">
              מגוון רחב של מוצרי פסטה איטלקיים בעבודת יד, מנות מיוחדות ומתכונים אותנטיים. כל מוצר מוכן בקפידה ובאהבה
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary btn-large">הזמן עכשיו</Link>
              <Link to="/recipes" className="btn btn-primary btn-large">צפה במתכונים</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-links-section">
        <div className="container">
          <div className="quick-links-grid">
            <Link to="/recipes" className="quick-link-card">
              <div className="quick-link-icon">📖</div>
              <h3>מתכונים</h3>
              <p>מתכונים אותנטיים ומפורטים</p>
            </Link>
            <Link to="/videos" className="quick-link-card">
              <div className="quick-link-icon">🎥</div>
              <h3>סרטונים</h3>
              <p>סרטוני הדרכה ובישול</p>
            </Link>
            <Link to="/products" className="quick-link-card">
              <div className="quick-link-icon">🛒</div>
              <h3>חנות</h3>
              <p>מוצרי פסטה בעבודת יד</p>
            </Link>
            <Link to="/events" className="quick-link-card">
              <div className="quick-link-icon">🎉</div>
              <h3>אירועים</h3>
              <p>שירותי קייטרינג לאירועים</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
