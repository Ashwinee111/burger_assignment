import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { BurgerProvider } from './context/BurgerContext';
import Navbar from './components/Navbar';
import Builder from './pages/Builder';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';

export default function App() {
  return (
    <BurgerProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Builder />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 600,
              borderRadius: '12px',
              background: '#3b1a08',
              color: '#fff',
            },
            success: { iconTheme: { primary: '#fbbf24', secondary: '#3b1a08' } },
          }}
        />
      </BrowserRouter>
    </BurgerProvider>
  );
}
