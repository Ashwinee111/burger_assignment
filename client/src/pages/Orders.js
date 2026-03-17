import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Orders.css';

const SLICE_COLORS = {
  Bread: '#f59e0b', 'Aloo Tikki': '#b45309', Paneer: '#fbbf24',
  Cheese: '#fde68a', Tomato: '#ef4444', Onion: '#a855f7', Lettuce: '#86efac',
};

const STATUS_COLORS = {
  Pending: { bg: '#fef3c7', text: '#b45309' },
  Confirmed: { bg: '#dbeafe', text: '#1d4ed8' },
  Preparing: { bg: '#fde68a', text: '#92400e' },
  Delivered: { bg: '#dcfce7', text: '#15803d' },
  Cancelled: { bg: '#fee2e2', text: '#b91c1c' },
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/orders')
      .then(r => setOrders(r.data))
      .catch(() => setError('Could not load orders. Is the server running?'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-loading">
          <div className="spinner" />
          <p>Loading orders…</p>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-error">
          <p>⚠️ {error}</p>
          <button onClick={() => navigate('/')}>Build a Burger</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="orders-page">
      <div className="container">
        <header className="orders-header">
          <h1>Order History</h1>
          <button className="new-order-btn" onClick={() => navigate('/')}>+ New Burger</button>
        </header>

        {orders.length === 0 ? (
          <div className="no-orders">
            <span className="no-orders-emoji">🍔</span>
            <p>No orders yet. Go build your first burger!</p>
            <button onClick={() => navigate('/')}>Build Now</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => {
              const sc = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
              const date = new Date(order.createdAt).toLocaleString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit',
              });
              return (
                <div key={order._id} className="order-card">
                  <div className="order-card-top">
                    <div className="order-meta">
                      <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
                      <span className="order-date">{date}</span>
                    </div>
                    <span
                      className="order-status"
                      style={{ background: sc.bg, color: sc.text }}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="order-card-body">
                    <div className="order-burger-visual">
                      {[...order.slices].reverse().map((slice, i) => (
                        <div
                          key={i}
                          className="order-layer"
                          style={{
                            background: SLICE_COLORS[slice.name] || '#fbbf24',
                            height: slice.name === 'Bread' ? '18px' : '9px',
                            borderRadius: slice.name === 'Bread' ? '50%' : '2px',
                          }}
                        />
                      ))}
                    </div>

                    <div className="order-details">
                      <div className="order-customer">
                        <strong>{order.customerName}</strong>
                        <span>{order.mobile}</span>
                      </div>
                      <div className="order-address">{order.address}</div>
                      <div className="order-slices">
                        {order.slices.filter(s => s.name !== 'Bread').map((s, i) => (
                          <span
                            key={i}
                            className="slice-tag"
                            style={{ background: SLICE_COLORS[s.name] + '30', borderColor: SLICE_COLORS[s.name] }}
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="order-summary">
                      <div className="order-summary-row"><span>Qty</span><strong>{order.quantity}</strong></div>
                      <div className="order-summary-row"><span>Payment</span><strong>{order.paymentMethod}</strong></div>
                      {order.discount > 0 && (
                        <div className="order-summary-row green"><span>Discount</span><strong>−₹{order.discount}</strong></div>
                      )}
                      <div className="order-total">₹{order.totalPrice}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
