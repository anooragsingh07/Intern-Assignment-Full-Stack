// ============================================
// MAIN ENTRY POINT
// ============================================
// Entry point for the React application
// Sets up providers and renders App

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import './index.css';

// Render the app to the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter - enables client-side routing */}
    <BrowserRouter>
      {/* CartProvider - provides cart state to all components */}
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
