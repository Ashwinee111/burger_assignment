import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBurger } from '../context/BurgerContext';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const { slices, totalPrice } = useBurger();

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-emoji">🍔</span>
          <span className="logo-text">BurgerCraft</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Build
          </Link>
          <Link to="/orders" className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}>
            Orders
          </Link>
          {slices.length > 2 && (
            <Link to="/checkout" className="nav-cta">
              Checkout · ₹{totalPrice}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
