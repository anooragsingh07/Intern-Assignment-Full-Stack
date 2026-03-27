// Amazon-style Checkout Page
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import * as api from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, refreshCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    shippingAddress: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.customerEmail || !formData.shippingAddress) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const result = await api.createOrder(formData);
      await refreshCart();
      navigate(`/order-confirmation/${result.orderId}`);
    } catch (err) {
      setError(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalINR = Math.floor(cartTotal * 83);

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h4>Your cart is empty</h4>
        <Link to="/" className="btn btn-amazon-yellow mt-3">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh' }}>
      
      {/* Header */}
      <div className="border-bottom py-3 mb-4" style={{ backgroundColor: '#f0f2f2' }}>
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center">
            <div className="col-auto">
              <Link to="/" className="text-decoration-none">
                <span className="fs-4 fw-bold" style={{ color: '#131921' }}>
                  shop<span style={{ color: '#febd69' }}>Ease</span>
                </span>
              </Link>
            </div>
            <div className="col text-center">
              <h4 className="mb-0">Checkout (<span style={{ color: '#007185' }}>{totalItems} items</span>)</h4>
            </div>
            <div className="col-auto">
              <i className="bi bi-lock-fill text-muted"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid px-3 px-lg-5">
        <div className="row">
          
          {/* Checkout Form */}
          <div className="col-lg-8 mb-4">
            
            {/* Delivery Address */}
            <div className="mb-4">
              <h5 className="mb-3">
                <span className="badge bg-secondary rounded-circle me-2">1</span>
                Delivery address
              </h5>
              
              <div className="ps-4">
                {error && (
                  <div className="alert alert-danger">{error}</div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontSize: '13px', fontWeight: 'bold' }}>
                        Full name (First and Last name)
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                        style={{ border: '1px solid #888', borderRadius: '4px' }}
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label className="form-label" style={{ fontSize: '13px', fontWeight: 'bold' }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        name="customerEmail"
                        value={formData.customerEmail}
                        onChange={handleChange}
                        required
                        style={{ border: '1px solid #888', borderRadius: '4px' }}
                      />
                    </div>
                    
                    <div className="col-12">
                      <label className="form-label" style={{ fontSize: '13px', fontWeight: 'bold' }}>
                        Address
                      </label>
                      <textarea
                        className="form-control"
                        name="shippingAddress"
                        value={formData.shippingAddress}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Street address, Apartment, City, State, PIN code"
                        required
                        style={{ border: '1px solid #888', borderRadius: '4px' }}
                      ></textarea>
                    </div>
                    
                    <div className="col-12">
                      <button 
                        type="submit" 
                        className="btn btn-amazon-yellow"
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : null}
                        Use this address
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <hr />

            {/* Payment Method */}
            <div className="mb-4">
              <h5 className="mb-3 text-muted">
                <span className="badge bg-secondary rounded-circle me-2">2</span>
                Payment method
              </h5>
              <div className="ps-4 text-muted" style={{ fontSize: '14px' }}>
                Cash on Delivery (COD)
              </div>
            </div>

            <hr />

            {/* Review Items */}
            <div className="mb-4">
              <h5 className="mb-3 text-muted">
                <span className="badge bg-secondary rounded-circle me-2">3</span>
                Review items and delivery
              </h5>
              
              <div className="ps-4">
                <div className="border rounded p-3">
                  <div className="delivery-text mb-3 fs-6">
                    <strong className="text-success">Delivery: Tomorrow</strong>
                  </div>
                  
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex mb-3">
                      <img 
                        src={item.image_url} 
                        alt={item.name}
                        style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                        }}
                      />
                      <div className="ms-3">
                        <div style={{ color: '#007185', fontSize: '14px' }}>{item.name}</div>
                        <div className="fw-bold">₹{Math.floor(item.subtotal * 83).toLocaleString()}</div>
                        <div className="text-muted" style={{ fontSize: '12px' }}>Qty: {item.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="checkout-card p-3" style={{ position: 'sticky', top: '20px' }}>
              
              <button 
                className="btn btn-amazon-yellow w-100 mb-3"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place your order'}
              </button>
              
              <div className="text-center text-muted mb-3" style={{ fontSize: '12px' }}>
                By placing your order, you agree to ShopEase's privacy notice and conditions of use.
              </div>

              <hr />

              <h6 className="mb-3">Order Summary</h6>
              
              <div style={{ fontSize: '13px' }}>
                <div className="d-flex justify-content-between mb-2">
                  <span>Items:</span>
                  <span>₹{totalINR.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery:</span>
                  <span className="text-success">FREE</span>
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between text-danger fs-5 fw-bold">
                <span>Order Total:</span>
                <span>₹{totalINR.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
