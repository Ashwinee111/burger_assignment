import React from 'react';
import BurgerVisual from '../components/BurgerVisual';
import SliceSelector from '../components/SliceSelector';
import PriceSummary from '../components/PriceSummary';
import './Builder.css';

export default function Builder() {
  return (
    <div className="builder-page">
      <div className="container">
        <header className="builder-header">
          <h1>Build Your Burger</h1>
          <p>Stack your favourite fillings between the buns. Drag to reorder, hover to remove.</p>
        </header>

        <div className="builder-grid">
          <section className="builder-visual-panel">
            <div className="panel-label">Your Burger</div>
            <BurgerVisual />
          </section>

          <aside className="builder-controls">
            <SliceSelector />
            <PriceSummary />
          </aside>
        </div>
      </div>
    </div>
  );
}
