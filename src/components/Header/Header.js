import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="nav-wrapper">
            <Link to="/" className="logo" onClick={closeMenu}>
              <h1>שף מקצועי</h1>
              <span className="tagline">פסטה בעבודת יד</span>
            </Link>
            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <li><Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>בית</Link></li>
              <li><Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={closeMenu}>אודותיי</Link></li>
              <li><Link to="/recipes" className={`nav-link ${isActive('/recipes')}`} onClick={closeMenu}>מתכונים</Link></li>
              <li><Link to="/videos" className={`nav-link ${isActive('/videos')}`} onClick={closeMenu}>סרטונים</Link></li>
              <li><Link to="/products" className={`nav-link ${isActive('/products')}`} onClick={closeMenu}>חנות</Link></li>
              <li><Link to="/events" className={`nav-link ${isActive('/events')}`} onClick={closeMenu}>אירועים</Link></li>
            </ul>
            <button 
              className="mobile-menu-toggle" 
              onClick={toggleMenu}
              aria-label="תפריט נייד"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
