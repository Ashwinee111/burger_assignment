import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useBurger, PLATFORM_FEE } from '../context/BurgerContext';
import './Checkout.css';

const SLICE_COLORS = {
  Bread: '#f59e0b', 'Aloo Tikki': '#b45309', Paneer: '#fbbf24',
  Cheese: '#fde68a', Tomato: '#ef4444', Onion: '#a855f7', Lettuce: '#86efac',
};

const PAYMENT_METHODS = ['UPI', 'Cash', 'COD', 'Net Banking'];

export default function Checkout() {
  const navigate = useNavigate();
  const { slices, quantity, subtotal, discount, extraCharge, totalPrice, reset } = useBurger();

  const [form, setForm] = useState({ customerName: '', mobile: '', address: '', paymentMethod: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const fillings = slices.filter(s => s.name !== 'Bread');

  if (fillings.length === 0) {
    navigate('/');
    return null;
  }

  function validate() {
    const e = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2)
      e.customerName = 'Name must be at least 2 characters.';
    if (!/^[6-9]\d{9}$/.test(form.mobile))
      e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.address.trim() || form.address.trim().length < 10)
      e.address = 'Address must be at least 10 characters.';
    if (!form.paymentMethod)
      e.paymentMethod = 'Please select a payment method.';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setLoading(true);
    try {
      await axios.post('/api/orders', {
        ...form,
        slices,
        quantity,
        subtotal,
        discount,
        extraCharge,
        platformFee: PLATFORM_FEE,
        totalPrice,
      });
      toast.success('🎉 Order placed successfully!');
      reset();
      navigate('/orders');
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <header className="checkout-header">
          <button className="back-btn" onClick={() => navigate('/')}>← Back to Builder</button>
          <h1>Checkout</h1>
        </header>

        <div className="checkout-grid">
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="form-section">
              <h3>Delivery Details</h3>

              <div className={`form-group ${errors.customerName ? 'has-error' : ''}`}>
                <label>Customer Name</label>
                <input
                  name="customerName"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.customerName}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.customerName && <span className="error-msg">{errors.customerName}</span>}
              </div>

              <div className={`form-group ${errors.mobile ? 'has-error' : ''}`}>
                <label>Mobile Number</label>
                <input
                  name="mobile"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.mobile}
                  onChange={handleChange}
                  maxLength={10}
                  autoComplete="tel"
                />
                {errors.mobile && <span className="error-msg">{errors.mobile}</span>}
              </div>

              <div className={`form-group ${errors.address ? 'has-error' : ''}`}>
                <label>Delivery Address</label>
                <textarea
                  name="address"
                  placeholder="House no., street, area, city, pincode"
                  value={form.address}
                  onChange={handleChange}
                  rows={3}
                  autoComplete="street-address"
                />
                {errors.address && <span className="error-msg">{errors.address}</span>}
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              <div className={`payment-options ${errors.paymentMethod ? 'has-error' : ''}`}>
                {PAYMENT_METHODS.map(method => (
                  <label
                    key={method}
                    className={`payment-option ${form.paymentMethod === method ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={form.paymentMethod === method}
                      onChange={handleChange}
                    />
                    <span className="payment-icon">
                      {method === 'UPI' ? '📱' : method === 'Cash' ? '💵' : method === 'COD' ? '🚚' : '🏦'}
                    </span>
                    <span>{method}</span>
                  </label>
                ))}
              </div>
              {errors.paymentMethod && <span className="error-msg">{errors.paymentMethod}</span>}
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? 'Placing Order…' : `Place Order · ₹${totalPrice}`}
            </button>
          </form>

          <aside className="cart-summary">
            <h3>Order Summary</h3>

            <div className="cart-burger">
              {[...slices].reverse().map((slice, i) => (
                <div
                  key={slice.id}
                  className="cart-layer"
                  style={{
                    background: SLICE_COLORS[slice.name] || '#fbbf24',
                    height: slice.name === 'Bread' ? '20px' : '11px',
                    borderRadius: slice.name === 'Bread' ? '50%' : '3px',
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>

            <div className="cart-slices">
              {slices.map((slice, i) => (
                <div key={slice.id} className="cart-slice-row">
                  <span className="dot" style={{ background: SLICE_COLORS[slice.name] }} />
                  <span>{slice.name}</span>
                  {slice.price > 0 && <span className="slice-price">₹{slice.price}</span>}
                </div>
              ))}
            </div>

            <div className="cart-qty">Quantity: <strong>{quantity}</strong></div>

            <div className="cart-pricing">
              <div className="cart-price-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
              {discount > 0 && <div className="cart-price-row green"><span>Discount</span><span>−₹{discount}</span></div>}
              {extraCharge > 0 && <div className="cart-price-row amber"><span>Extra charge</span><span>+₹{extraCharge}</span></div>}
              <div className="cart-price-row"><span>× {quantity}</span><span></span></div>
              <div className="cart-price-row"><span>Platform fee</span><span>₹{PLATFORM_FEE}</span></div>
              <div className="cart-price-row total"><span>Total</span><span>₹{totalPrice}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
