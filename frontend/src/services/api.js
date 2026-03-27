// ============================================
// API SERVICE
// ============================================
// All API calls using fetch (not axios)

// Base URL - uses environment variable in production
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Generate a unique session ID for this user
const getSessionId = () => {
  let sessionId = localStorage.getItem('session_id');
  if (!sessionId) {
    sessionId = 'user-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('session_id', sessionId);
  }
  return sessionId;
};

const SESSION_ID = getSessionId();

// ============================================
// HELPER FUNCTION
// ============================================

const fetchApi = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': SESSION_ID,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
};

// ============================================
// PRODUCT API CALLS
// ============================================

export const getProducts = () => fetchApi('/products');

export const getProductById = (id) => fetchApi(`/products/${id}`);

export const getProductsByCategory = (category) => fetchApi(`/products/category/${category}`);

// ============================================
// CART API CALLS
// ============================================

export const getCart = () => fetchApi('/cart');

export const addToCart = (productId, quantity = 1) => 
  fetchApi('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });

export const updateCartItem = (cartItemId, quantity) => 
  fetchApi(`/cart/${cartItemId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  });

export const removeFromCart = (cartItemId) => 
  fetchApi(`/cart/${cartItemId}`, {
    method: 'DELETE',
  });

// ============================================
// ORDER API CALLS
// ============================================

export const createOrder = (orderData) => 
  fetchApi('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });

export const getOrderById = (orderId) => fetchApi(`/orders/${orderId}`);
