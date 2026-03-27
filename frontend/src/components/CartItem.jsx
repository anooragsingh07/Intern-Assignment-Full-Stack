// Amazon-style Cart Item Component
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();
  const [updating, setUpdating] = useState(false);

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setUpdating(true);
      await updateQuantity(item.id, newQuantity);
      setUpdating(false);
    }
  };

  const handleRemove = async () => {
    setUpdating(true);
    await removeItem(item.id);
  };

  return (
    <div className="cart-item-amazon">
      <div className="row">
        
        {/* Product Image */}
        <div className="col-3 col-md-2">
          <Link to={`/product/${item.product_id}`}>
            <img 
              src={item.image_url} 
              alt={item.name}
              className="img-fluid"
              style={{ maxHeight: '180px', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150x150?text=No+Image';
              }}
            />
          </Link>
        </div>
        
        {/* Product Details */}
        <div className="col-9 col-md-10">
          <div className="row">
            <div className="col-md-8">
              
              {/* Product Name */}
              <Link 
                to={`/product/${item.product_id}`} 
                className="text-decoration-none"
                style={{ color: '#007185', fontSize: '16px' }}
              >
                <h6 className="mb-1">{item.name}</h6>
              </Link>
              
              {/* In Stock */}
              <p className="text-success mb-1" style={{ fontSize: '12px' }}>In stock</p>
              
              {/* Prime */}
              <div className="mb-2">
                <span className="prime-badge">
                  <i className="bi bi-check-circle-fill me-1"></i>prime
                </span>
                <span className="text-muted ms-2" style={{ fontSize: '12px' }}>
                  FREE Delivery
                </span>
              </div>
              
              {/* Gift Option */}
              <div className="mb-2">
                <input type="checkbox" id={`gift-${item.id}`} className="me-2" />
                <label htmlFor={`gift-${item.id}`} style={{ fontSize: '13px' }}>
                  This is a gift
                </label>
              </div>
              
              {/* Actions */}
              <div className="d-flex align-items-center flex-wrap gap-2">
                
                {/* Quantity Dropdown */}
                <div className="d-flex align-items-center">
                  <select 
                    className="form-select form-select-sm"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                    disabled={updating}
                    style={{ width: '80px', fontSize: '13px', backgroundColor: '#f0f2f2', border: '1px solid #d5d9d9', borderRadius: '8px' }}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(num => (
                      <option key={num} value={num}>Qty: {num}</option>
                    ))}
                  </select>
                </div>
                
                <span className="text-muted">|</span>
                
                {/* Delete */}
                <button 
                  className="btn btn-link p-0 text-decoration-none"
                  onClick={handleRemove}
                  disabled={updating}
                  style={{ color: '#007185', fontSize: '13px' }}
                >
                  Delete
                </button>
                
                <span className="text-muted">|</span>
                
                {/* Save for later */}
                <button 
                  className="btn btn-link p-0 text-decoration-none"
                  style={{ color: '#007185', fontSize: '13px' }}
                >
                  Save for later
                </button>
                
                <span className="text-muted">|</span>
                
                {/* Share */}
                <button 
                  className="btn btn-link p-0 text-decoration-none"
                  style={{ color: '#007185', fontSize: '13px' }}
                >
                  Share
                </button>
              </div>
            </div>
            
            {/* Price */}
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <span className="fw-bold fs-5">₹{Math.floor(item.subtotal * 83).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
