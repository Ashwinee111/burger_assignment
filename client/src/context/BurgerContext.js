import React, { createContext, useContext, useReducer, useCallback } from 'react';

export const SLICE_TYPES = [
  { name: 'Bread', price: 0, color: '#f59e0b', pattern: 'bread', emoji: '🍞' },
  { name: 'Aloo Tikki', price: 20, color: '#d97706', pattern: 'tikki', emoji: '🥙' },
  { name: 'Paneer', price: 25, color: '#fbbf24', pattern: 'paneer', emoji: '🧀' },
  { name: 'Cheese', price: 15, color: '#fde68a', pattern: 'cheese', emoji: '🫕' },
  { name: 'Tomato', price: 10, color: '#ef4444', pattern: 'tomato', emoji: '🍅' },
  { name: 'Onion', price: 10, color: '#a855f7', pattern: 'onion', emoji: '🧅' },
  { name: 'Lettuce', price: 8, color: '#22c55e', pattern: 'lettuce', emoji: '🥬' },
];

export const PLATFORM_FEE = 10;
export const MAX_SLICES = 10;

function calcPricing(slices) {
  const nonBread = slices.filter(s => s.name !== 'Bread');
  const subtotal = nonBread.reduce((sum, s) => sum + s.price, 0);

  const hasCheese = nonBread.some(s => s.name === 'Cheese');
  const hasPaneer = nonBread.some(s => s.name === 'Paneer');
  const discount = hasCheese && hasPaneer ? 3 : 0;

  let extraCharge = 0;
  for (let i = 0; i < nonBread.length - 1; i++) {
    if (nonBread[i].name === 'Aloo Tikki' && nonBread[i + 1].name === 'Aloo Tikki') {
      extraCharge += 2;
    }
  }

  return { subtotal, discount, extraCharge };
}

const initialState = {
  slices: [
    { ...SLICE_TYPES[0], id: 'bread-top-0' },
    { ...SLICE_TYPES[0], id: 'bread-bottom-1' },
  ],
  quantity: 1,
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_SLICE': {
      const inner = state.slices.slice(0, -1);
      const bottom = state.slices[state.slices.length - 1];
      const newSlice = { ...action.payload, id: `${action.payload.name}-${Date.now()}` };
      const nonBreadCount = [...inner, newSlice].filter(s => s.name !== 'Bread').length;
      if (inner.length + 2 >= MAX_SLICES) return state; // bread top + inner + bread bottom
      return { ...state, slices: [...inner, newSlice, bottom] };
    }
    case 'REMOVE_SLICE': {
      const updated = state.slices.filter((_, i) => i !== action.index);
      return { ...state, slices: updated };
    }
    case 'REORDER_SLICES': {
      return { ...state, slices: action.slices };
    }
    case 'SET_QUANTITY':
      return { ...state, quantity: Math.max(1, action.value) };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const BurgerContext = createContext(null);

export function BurgerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addSlice = useCallback((slice) => dispatch({ type: 'ADD_SLICE', payload: slice }), []);
  const removeSlice = useCallback((index) => dispatch({ type: 'REMOVE_SLICE', index }), []);
  const reorderSlices = useCallback((slices) => dispatch({ type: 'REORDER_SLICES', slices }), []);
  const setQuantity = useCallback((value) => dispatch({ type: 'SET_QUANTITY', value }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  const nonBreadSlices = state.slices.filter(s => s.name !== 'Bread');
  const totalSlices = state.slices.length;
  const isFull = totalSlices >= MAX_SLICES;
  const showSplitSuggestion = nonBreadSlices.length > 6;

  const { subtotal, discount, extraCharge } = calcPricing(state.slices);
  const totalPrice = ((subtotal - discount + extraCharge) * state.quantity) + PLATFORM_FEE;

  return (
    <BurgerContext.Provider value={{
      slices: state.slices,
      quantity: state.quantity,
      addSlice, removeSlice, reorderSlices, setQuantity, reset,
      subtotal, discount, extraCharge, totalPrice,
      isFull, showSplitSuggestion, totalSlices,
    }}>
      {children}
    </BurgerContext.Provider>
  );
}

export function useBurger() {
  return useContext(BurgerContext);
}
