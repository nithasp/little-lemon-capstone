import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './header.css';
import logo from '../../../assets/images/little-lemon-logo.svg';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" onClick={closeMobileMenu}>
            <img src={logo} alt="Little Lemon" />
          </Link>
        </div>
        
        <button 
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
            <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#menu" onClick={closeMobileMenu}>Menu</a></li>
            <li><Link to="/reservations" onClick={closeMobileMenu}>Reservations</Link></li>
            <li><a href="#order" onClick={closeMobileMenu}>Order Online</a></li>
            <li><a href="#login" onClick={closeMobileMenu}>Login</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

