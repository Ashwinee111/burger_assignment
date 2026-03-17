import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBurger, PLATFORM_FEE } from '../context/BurgerContext';
import './PriceSummary.css';

export default function PriceSummary() {
  const { slices, quantity, setQuantity, subtotal, discount, extraCharge, totalPrice, reset } = useBurger();
  const navigate = useNavigate();

  const hasFillings = slices.filter(s => s.name !== 'Bread').length > 0;

  return (
    <div className="price-summary">
      <h3>Your Order</h3>

      <div className="quantity-row">
        <span className="qty-label">Quantity</span>
        <div className="qty-control">
          <button className="qty-btn" onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1}>−</button>
          <span className="qty-value">{quantity}</span>
          <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
      </div>

      <div className="price-breakdown">
        <div className="price-row">
          <span>Slices subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        {discount > 0 && (
          <div className="price-row discount">
            <span>🎉 Cheese + Paneer discount</span>
            <span>−₹{discount}</span>
          </div>
        )}
        {extraCharge > 0 && (
          <div className="price-row extra">
            <span>⚡ Double Aloo Tikki charge</span>
            <span>+₹{extraCharge}</span>
          </div>
        )}
        <div className="price-row">
          <span>Quantity × {quantity}</span>
          <span>×{quantity}</span>
        </div>
        <div className="price-row">
          <span>Platform fee</span>
          <span>₹{PLATFORM_FEE}</span>
        </div>
        <div className="price-row total">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>
      </div>

      <div className="summary-actions">
        <button
          className="checkout-btn"
          onClick={() => navigate('/checkout')}
          disabled={!hasFillings}
        >
          Proceed to Checkout →
        </button>
        <button className="reset-btn" onClick={reset}>
          Reset Burger
        </button>
      </div>
    </div>
  );
}
