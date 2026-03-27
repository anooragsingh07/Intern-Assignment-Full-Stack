// ============================================
// APP COMPONENT
// ============================================
// Main application component with routing
// Sets up all page routes

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';

// Functional component
function App() {
  return (
    <div className="app">
      
      {/* Navbar - appears on all pages */}
      <Navbar />
      
      {/* Main content area */}
      <main>
        <Routes>
          {/* Home page - Product listing */}
          <Route path="/" element={<ProductList />} />
          
          {/* Product detail page */}
          <Route path="/product/:id" element={<ProductDetail />} />
          
          {/* Shopping cart page */}
          <Route path="/cart" element={<Cart />} />
          
          {/* Checkout page */}
          <Route path="/checkout" element={<Checkout />} />
          
          {/* Order confirmation page */}
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
