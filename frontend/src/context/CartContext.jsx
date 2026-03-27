// ============================================
// CART CONTEXT
// ============================================
// Global state management for shopping cart
// Provides cart data to all components

import { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';

// Step 1: Create the Context
const CartContext = createContext();

// Step 2: Custom Hook to use Cart Context
// This makes it easy to access cart in any component
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Step 3: Cart Provider Component
// Wraps the app and provides cart state to all children
export const CartProvider = ({ children }) => {
  // ============================================
  // STATE VARIABLES (using useState)
  // ============================================
  
  const [cartItems, setCartItems] = useState([]);    // Array of cart items
  const [cartTotal, setCartTotal] = useState(0);     // Total price
  const [itemCount, setItemCount] = useState(0);     // Number of items
  const [loading, setLoading] = useState(false);     // Loading state

  // ============================================
  // FETCH CART FROM BACKEND
  // ============================================
  
  const fetchCart = async () => {
    try {
      setLoading(true);
      
      // Call API using fetch
      const data = await api.getCart();
      
      // Update state with response data
      setCartItems(data.items);
      setCartTotal(data.total);
      setItemCount(data.itemCount);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // LOAD CART ON MOUNT (using useEffect)
  // ============================================
  
  useEffect(() => {
    fetchCart();
  }, []); // Empty array = run once on mount

  // ============================================
  // CART FUNCTIONS
  // ============================================

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    try {
      await api.addToCart(productId, quantity);
      await fetchCart(); // Refresh cart
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  };

  // Update item quantity
  const updateQuantity = async (cartItemId, quantity) => {
    try {
      await api.updateCartItem(cartItemId, quantity);
      await fetchCart();
      return true;
    } catch (error) {
      console.error('Error updating cart:', error);
      return false;
    }
  };

  // Remove item from cart
  const removeItem = async (cartItemId) => {
    try {
      await api.removeFromCart(cartItemId);
      await fetchCart();
      return true;
    } catch (error) {
      console.error('Error removing item:', error);
      return false;
    }
  };

  // ============================================
  // PROVIDE VALUES TO CHILDREN
  // ============================================
  
  const value = {
    cartItems,
    cartTotal,
    itemCount,
    loading,
    addToCart,
    updateQuantity,
    removeItem,
    refreshCart: fetchCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
