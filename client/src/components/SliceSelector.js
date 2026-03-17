import React from 'react';
import { SLICE_TYPES, useBurger } from '../context/BurgerContext';
import './SliceSelector.css';

const SLICE_META = {
  'Aloo Tikki': { emoji: '🥙', desc: 'Spiced potato patty', color: '#b45309', light: '#fef3c7' },
  'Paneer':     { emoji: '🧀', desc: 'Cottage cheese slice', color: '#d97706', light: '#fef9e7' },
  'Cheese':     { emoji: '🫕', desc: 'Melted cheddar', color: '#eab308', light: '#fefce8' },
  'Tomato':     { emoji: '🍅', desc: 'Fresh tomato', color: '#dc2626', light: '#fef2f2' },
  'Onion':      { emoji: '🧅', desc: 'Crispy onion rings', color: '#9333ea', light: '#faf5ff' },
  'Lettuce':    { emoji: '🥬', desc: 'Crisp lettuce', color: '#16a34a', light: '#f0fdf4' },
};

export default function SliceSelector() {
  const { addSlice, isFull, totalSlices, slices } = useBurger();
  const fillings = SLICE_TYPES.filter(s => s.name !== 'Bread');

  return (
    <div className="slice-selector">
      <div className="selector-header">
        <div>
          <h3>Ingredients</h3>
          <p className="selector-sub">Tap to add to your burger</p>
        </div>
        <div className="filling-counter">
          <div
            className="counter-ring"
            style={{ '--pct': `${((totalSlices - 2) / 8) * 100}%` }}
          >
            <span>{totalSlices - 2}</span>
            <small>/8</small>
          </div>
        </div>
      </div>

      {isFull && (
        <div className="full-warning">🚫 Max fillings reached! Remove one to add another.</div>
      )}

      <div className="slice-grid">
        {fillings.map(slice => {
          const meta = SLICE_META[slice.name];
          const count = slices.filter(s => s.name === slice.name).length;
          return (
            <button
              key={slice.name}
              className={`slice-card ${isFull ? 'disabled' : ''}`}
              onClick={() => addSlice(slice)}
              disabled={isFull}
              style={{
                '--card-color': meta.color,
                '--card-light': meta.light,
              }}
            >
              {count > 0 && <span className="slice-count-badge">{count}</span>}
              <div className="slice-card-emoji">{meta.emoji}</div>
              <div className="slice-card-info">
                <span className="slice-card-name">{slice.name}</span>
                <span className="slice-card-desc">{meta.desc}</span>
              </div>
              <div className="slice-card-price">₹{slice.price}</div>
              <div className="slice-card-add">+</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
