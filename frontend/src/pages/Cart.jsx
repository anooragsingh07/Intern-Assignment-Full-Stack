// Amazon-style Cart Page
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, cartTotal, loading } = useCart();

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalINR = Math.floor(cartTotal * 83);

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="container-fluid px-3 px-lg-5 py-4">
        <div className="row">
          <div className="col-lg-9">
            <div className="bg-white p-4 rounded">
              <div className="row align-items-center">
                <div className="col-md-3 text-center mb-3 mb-md-0">
                  <img 
                    src="https://m.media-amazon.com/images/G/31/cart/empty/kettle-desaturated._CB424694257_.svg" 
                    alt="Empty cart"
                    style={{ height: '150px' }}
                  />
                </div>
                <div className="col-md-9">
                  <h4>Your ShopEase Cart is empty</h4>
                  <p className="text-muted">Shop today's deals</p>
                  <Link to="/" className="btn btn-amazon-yellow">Continue Shopping</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-3 px-lg-5 py-4">
      <div className="row">
        
        {/* Cart Items */}
        <div className="col-lg-9 mb-4">
          <div className="bg-white rounded">
            
            {/* Header */}
            <div className="p-4 border-bottom">
              <h4 className="mb-1">Shopping Cart</h4>
              <div className="text-end" style={{ fontSize: '13px', color: '#007185' }}>
                Deselect all items
              </div>
              <div className="text-end text-muted" style={{ fontSize: '14px' }}>
                Price
              </div>
            </div>
            
            {/* Cart Items */}
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
            
            {/* Subtotal */}
            <div className="p-4 text-end" style={{ fontSize: '18px' }}>
              Subtotal ({totalItems} items): <strong>₹{totalINR.toLocaleString()}</strong>
            </div>
          </div>

          {/* Continue Shopping */}
          <div className="mt-3">
            <Link to="/" style={{ color: '#007185', fontSize: '14px' }}>
              <i className="bi bi-arrow-left me-1"></i> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Checkout Box */}
        <div className="col-lg-3">
          <div className="checkout-card p-3 mb-3">
            
            {/* Free Delivery Message */}
            <div className="mb-3 d-flex align-items-start" style={{ fontSize: '13px' }}>
              <i className="bi bi-check-circle-fill text-success me-2 mt-1"></i>
              <span>
                Your order is eligible for FREE Delivery. 
                <span className="text-muted"> Select this option at checkout.</span>
              </span>
            </div>
            
            {/* Subtotal */}
            <div className="mb-3" style={{ fontSize: '18px' }}>
              Subtotal ({totalItems} items): <strong>₹{totalINR.toLocaleString()}</strong>
            </div>
            
            {/* Gift Option */}
            <div className="mb-3">
              <input type="checkbox" id="gift" className="me-2" />
              <label htmlFor="gift" style={{ fontSize: '13px' }}>This order contains a gift</label>
            </div>
            
            {/* Checkout Button */}
            <Link to="/checkout" className="btn btn-amazon-yellow w-100">
              Proceed to Buy
            </Link>
          </div>

          {/* EMI Info */}
          <div className="checkout-card p-3">
            <div style={{ fontSize: '13px' }}>
              <strong>EMI Available</strong>
              <p className="text-muted mb-0 mt-1">
                Your order qualifies for EMI with valid credit cards (different for different cards).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
