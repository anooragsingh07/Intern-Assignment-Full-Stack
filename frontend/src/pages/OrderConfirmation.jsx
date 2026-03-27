// Amazon-style Order Confirmation Page
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as api from '../services/api';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await api.getOrderById(orderId);
        setOrder(data);
      } catch (err) {
        setError('Failed to load order');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container py-5 text-center">
        <h4>Order not found</h4>
        <Link to="/" className="btn btn-amazon-yellow mt-3">Continue Shopping</Link>
      </div>
    );
  }

  const totalINR = Math.floor(order.total_amount * 83);

  return (
    <div style={{ backgroundColor: '#f0f2f2', minHeight: '100vh' }}>
      
      {/* Success Header */}
      <div className="bg-white border-bottom py-4">
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center">
            <div className="col-auto">
              <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '50px' }}></i>
            </div>
            <div className="col">
              <h4 className="mb-1 text-success">Order placed, thank you!</h4>
              <p className="mb-0 text-muted">
                Confirmation will be sent to your email: <strong>{order.customer_email}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid px-3 px-lg-5 py-4">
        <div className="row">
          
          {/* Order Details */}
          <div className="col-lg-8 mb-4">
            
            {/* Delivery Info */}
            <div className="bg-white rounded p-4 mb-3">
              <h5 className="mb-3">Delivery Details</h5>
              
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <div className="text-muted" style={{ fontSize: '13px' }}>Shipping Address</div>
                    <div className="fw-bold">{order.customer_name}</div>
                    <div style={{ fontSize: '14px' }}>{order.shipping_address}</div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <div className="text-muted" style={{ fontSize: '13px' }}>Estimated Delivery</div>
                    <div className="fw-bold text-success">Tomorrow by 9 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Order #{order.id}</h5>
                <span className={`badge ${order.status === 'pending' ? 'bg-warning' : 'bg-success'}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              
              {order.items.map(item => (
                <div key={item.id} className="d-flex py-3 border-bottom">
                  <img 
                    src={item.image_url} 
                    alt={item.name}
                    className="rounded"
                    style={{ width: '100px', height: '100px', objectFit: 'contain', backgroundColor: '#f7f7f7' }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                    }}
                  />
                  <div className="ms-3 flex-grow-1">
                    <h6 style={{ color: '#007185' }}>{item.name}</h6>
                    <div className="text-muted" style={{ fontSize: '13px' }}>Qty: {item.quantity}</div>
                    <div className="fw-bold mt-2">₹{Math.floor(item.quantity * item.price * 83).toLocaleString()}</div>
                  </div>
                  <div>
                    <Link to={`/product/${item.product_id}`} className="btn btn-amazon btn-sm">
                      Buy it again
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="bg-white rounded p-4">
              <h5 className="mb-3">Order Summary</h5>
              
              <div style={{ fontSize: '14px' }}>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Order #</span>
                  <span>{order.id}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Order Date</span>
                  <span>{new Date(order.created_at).toLocaleDateString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Items Subtotal</span>
                  <span>₹{totalINR.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success">FREE</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between fs-5 fw-bold text-danger">
                  <span>Grand Total:</span>
                  <span>₹{totalINR.toLocaleString()}</span>
                </div>
              </div>

              <hr />

              <div className="text-center">
                <Link to="/" className="btn btn-amazon-yellow w-100">
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Need Help */}
            <div className="bg-white rounded p-4 mt-3">
              <h6>Need Help?</h6>
              <ul className="list-unstyled mb-0" style={{ fontSize: '13px' }}>
                <li className="mb-2">
                  <a href="#" style={{ color: '#007185' }}>Track your package</a>
                </li>
                <li className="mb-2">
                  <a href="#" style={{ color: '#007185' }}>Return or replace items</a>
                </li>
                <li>
                  <a href="#" style={{ color: '#007185' }}>Contact Customer Service</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
