import React from 'react';
import { useBurger } from '../context/BurgerContext';
import './BurgerVisual.css';

const SLICE_CONFIG = {
  Bread: {
    gradient: 'linear-gradient(180deg, #f5c842 0%, #e8a020 40%, #c97a10 100%)',
    shadow: '0 6px 16px rgba(180,100,10,0.45)',
    height: 52,
    isTop: false,
    topGradient: 'linear-gradient(180deg, #f7d060 0%, #f0b030 35%, #d4890e 100%)',
    label: '🍞',
    texture: 'bread',
  },
  'Aloo Tikki': {
    gradient: 'linear-gradient(180deg, #c97a20 0%, #a85c10 50%, #8a4508 100%)',
    shadow: '0 4px 12px rgba(120,60,8,0.4)',
    height: 30,
    label: '🥙',
    texture: 'tikki',
  },
  Paneer: {
    gradient: 'linear-gradient(180deg, #fef9e7 0%, #fde68a 40%, #f5c842 100%)',
    shadow: '0 3px 10px rgba(200,150,20,0.35)',
    height: 22,
    label: '🧀',
    texture: 'paneer',
  },
  Cheese: {
    gradient: 'linear-gradient(180deg, #fde047 0%, #facc15 50%, #eab308 100%)',
    shadow: '0 2px 8px rgba(200,160,0,0.4)',
    height: 14,
    label: '🫕',
    texture: 'cheese',
    melty: true,
  },
  Tomato: {
    gradient: 'linear-gradient(180deg, #f87171 0%, #ef4444 40%, #dc2626 100%)',
    shadow: '0 3px 10px rgba(200,30,30,0.35)',
    height: 18,
    label: '🍅',
    texture: 'tomato',
  },
  Onion: {
    gradient: 'linear-gradient(180deg, #e9d5ff 0%, #c084fc 40%, #a855f7 100%)',
    shadow: '0 3px 10px rgba(140,60,200,0.3)',
    height: 16,
    label: '🧅',
    texture: 'onion',
  },
  Lettuce: {
    gradient: 'linear-gradient(180deg, #bbf7d0 0%, #4ade80 40%, #16a34a 100%)',
    shadow: '0 3px 12px rgba(20,160,60,0.35)',
    height: 20,
    label: '🥬',
    texture: 'lettuce',
    wavy: true,
  },
};

function LettuceWave({ color }) {
  return (
    <svg className="lettuce-wave" viewBox="0 0 300 24" preserveAspectRatio="none">
      <path
        d="M0,12 C20,2 40,22 60,12 C80,2 100,22 120,12 C140,2 160,22 180,12 C200,2 220,22 240,12 C260,2 280,22 300,12 L300,24 L0,24 Z"
        fill={color}
        opacity="0.6"
      />
      <path
        d="M0,14 C25,4 50,24 75,14 C100,4 125,24 150,14 C175,4 200,24 225,14 C250,4 275,24 300,14 L300,24 L0,24 Z"
        fill={color}
        opacity="0.4"
      />
    </svg>
  );
}

function CheeseSlice() {
  return (
    <svg className="cheese-drip" viewBox="0 0 300 20" preserveAspectRatio="none">
      <path
        d="M0,4 C30,4 30,18 50,18 C70,18 70,4 100,4 C130,4 130,16 155,16 C180,16 180,4 210,4 C240,4 240,14 265,14 C285,14 285,4 300,4 L300,0 L0,0 Z"
        fill="#facc15"
        opacity="0.9"
      />
    </svg>
  );
}

export default function BurgerVisual() {
  const { slices, removeSlice, showSplitSuggestion } = useBurger();

  return (
    <div className="burger-visual-wrap">
      {showSplitSuggestion && (
        <div className="split-suggestion">
          👨‍🍳 Chef suggests splitting this burger into two burgers
        </div>
      )}

      <div className="burger-scene">
        {slices.length <= 2 && (
          <div className="empty-hint">
            <span>👆</span>
            <p>Add ingredients from the right panel</p>
          </div>
        )}

        <div className="burger-stack">
          {[...slices].reverse().map((slice, revIdx) => {
            const realIdx = slices.length - 1 - revIdx;
            const cfg = SLICE_CONFIG[slice.name] || SLICE_CONFIG['Paneer'];
            const isBread = slice.name === 'Bread';
            const isTopBread = isBread && realIdx === slices.length - 1;
            const isBottomBread = isBread && realIdx === 0;
            const isFirstSlice = revIdx === 0;

            return (
              <div
                key={slice.id}
                className={`
                  bun-layer
                  ${isBread ? (isTopBread ? 'bun-top' : 'bun-bottom') : 'filling'}
                  ${cfg.wavy ? 'wavy' : ''}
                  ${cfg.melty ? 'melty' : ''}
                  layer-anim
                `}
                style={{
                  '--h': `${cfg.height}px`,
                  '--grad': isTopBread ? cfg.topGradient : cfg.gradient,
                  '--shadow': cfg.shadow,
                  animationDelay: `${revIdx * 0.07}s`,
                }}
              >
                {cfg.melty && <CheeseSlice />}

                {cfg.wavy && <LettuceWave color="#16a34a" />}

                <div className="layer-body">
                  {isTopBread && (
                    <div className="sesame-seeds">
                      {[...Array(6)].map((_, i) => (
                        <span key={i} className="seed" style={{ left: `${15 + i * 13}%`, top: `${20 + (i % 2) * 25}%` }} />
                      ))}
                    </div>
                  )}

                  {isTopBread && <div className="bun-shine" />}

                  {!isBread && slice.name === 'Aloo Tikki' && (
                    <div className="tikki-texture">
                      {[...Array(4)].map((_, i) => <span key={i} className="tikki-line" />)}
                    </div>
                  )}
                  {!isBread && slice.name === 'Tomato' && (
                    <div className="tomato-seeds">
                      {[...Array(5)].map((_, i) => <span key={i} className="tomato-seed" style={{ left: `${10 + i * 18}%` }} />)}
                    </div>
                  )}
                  {!isBread && slice.name === 'Onion' && (
                    <div className="onion-rings">
                      {[...Array(3)].map((_, i) => <span key={i} className="onion-ring" style={{ left: `${15 + i * 28}%` }} />)}
                    </div>
                  )}
                </div>

                <div className="layer-meta">
                  <span className="layer-emoji">{cfg.label}</span>
                  <span className="layer-name">{slice.name}</span>
                  {slice.price > 0 && <span className="layer-cost">₹{slice.price}</span>}
                  {!isBread && (
                    <button
                      className="layer-remove"
                      onClick={() => removeSlice(realIdx)}
                      title={`Remove ${slice.name}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="burger-plate">
          <div className="plate-inner" />
        </div>
      </div>
    </div>
  );
}
