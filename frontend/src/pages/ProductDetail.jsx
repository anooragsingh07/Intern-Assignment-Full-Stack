// Amazon-style Product Detail Page
import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import * as api from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  // Generate consistent rating based on product ID
  const { rating, reviews } = useMemo(() => {
    const seed = parseInt(id) || 1;
    const ratingValue = 3.5 + ((seed * 17) % 15) / 10;
    const reviewCount = 100 + ((seed * 137) % 4900);
    return {
      rating: ratingValue.toFixed(1),
      reviews: reviewCount
    };
  }, [id]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await api.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    setAdding(true);
    await addToCart(product.id, quantity);
    setAdding(false);
    setAdded(true);
  };

  const handleBuyNow = async () => {
    setAdding(true);
    await addToCart(product.id, quantity);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <h4>Product not found</h4>
        <Link to="/" className="btn btn-amazon mt-3">Continue Shopping</Link>
      </div>
    );
  }

  const priceINR = Math.floor(product.price * 83);
  const mrpINR = Math.floor(product.price * 83 * 1.4);
  const discount = Math.floor(((mrpINR - priceINR) / mrpINR) * 100);

  return (
    <div className="container-fluid px-3 px-lg-5 py-4" style={{ backgroundColor: 'white' }}>
      
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb" style={{ fontSize: '12px' }}>
          <li className="breadcrumb-item"><Link to="/" style={{ color: '#007185' }}>Home</Link></li>
          <li className="breadcrumb-item"><Link to="/" style={{ color: '#007185' }}>{product.category}</Link></li>
          <li className="breadcrumb-item active">{product.name}</li>
        </ol>
      </nav>

      <div className="row">
        
        {/* Product Image */}
        <div className="col-md-4 mb-4">
          <div className="border rounded p-3 text-center" style={{ position: 'sticky', top: '100px' }}>
            <img 
              src={product.image_url} 
              alt={product.name}
              className="img-fluid"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
              }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="col-md-5 mb-4">
          
          {/* Title */}
          <h4 className="mb-2">{product.name}</h4>
          
          {/* Brand */}
          <p className="mb-2">
            <span style={{ color: '#007185', fontSize: '14px' }}>Visit the ShopEase Store</span>
          </p>
          
          {/* Rating */}
          <div className="d-flex align-items-center mb-2">
            <span className="me-1" style={{ color: '#007185', fontSize: '14px' }}>{rating}</span>
            <div className="stars me-2">
              {[1,2,3,4,5].map(star => (
                <i key={star} className={`bi ${star <= Math.floor(rating) ? 'bi-star-fill' : 'bi-star-half'}`} style={{ fontSize: '14px' }}></i>
              ))}
            </div>
            <span style={{ color: '#007185', fontSize: '14px' }}>{reviews.toLocaleString()} ratings</span>
          </div>

          <hr />

          {/* Price */}
          <div className="mb-3">
            <div className="d-flex align-items-baseline">
              <span className="text-danger me-2" style={{ fontSize: '18px' }}>-{discount}%</span>
              <span className="price-symbol fs-5">₹</span>
              <span style={{ fontSize: '28px' }}>{priceINR.toLocaleString()}</span>
            </div>
            <div style={{ fontSize: '13px', color: '#565959' }}>
              M.R.P.: <del>₹{mrpINR.toLocaleString()}</del>
            </div>
            <div className="text-muted" style={{ fontSize: '12px' }}>
              Inclusive of all taxes
            </div>
          </div>

          {/* EMI */}
          <div className="mb-3 p-2 rounded" style={{ backgroundColor: '#f7f7f7', fontSize: '13px' }}>
            <strong>EMI</strong> starts at ₹{Math.floor(priceINR / 12).toLocaleString()}. No Cost EMI available
          </div>

          <hr />

          {/* Description */}
          <div className="mb-3">
            <h6>About this item</h6>
            <ul style={{ fontSize: '14px' }}>
              <li>{product.description}</li>
              <li>Premium quality product</li>
              <li>Fast and reliable shipping</li>
              <li>Easy returns within 7 days</li>
            </ul>
          </div>
        </div>

        {/* Buy Box */}
        <div className="col-md-3 mb-4">
          <div className="border rounded p-3">
            
            {/* Price */}
            <div className="mb-2">
              <span className="price-symbol">₹</span>
              <span style={{ fontSize: '24px' }}>{priceINR.toLocaleString()}</span>
            </div>

            {/* Delivery */}
            <div className="mb-2" style={{ fontSize: '13px' }}>
              <span className="text-success">FREE delivery</span> <strong>Tomorrow</strong>
            </div>
            <div className="mb-3" style={{ fontSize: '13px' }}>
              Or fastest delivery <strong>Today</strong>
            </div>

            {/* Location */}
            <div className="mb-3 d-flex align-items-center" style={{ fontSize: '12px', color: '#007185' }}>
              <i className="bi bi-geo-alt me-1"></i>
              <span>Deliver to India</span>
            </div>

            {/* Stock */}
            <div className="mb-3">
              {product.stock > 0 ? (
                <span className="text-success fs-5">In stock</span>
              ) : (
                <span className="text-danger fs-5">Out of stock</span>
              )}
            </div>

            {/* Quantity */}
            <div className="mb-3">
              <select 
                className="form-select form-select-sm"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                style={{ width: '100px', backgroundColor: '#f0f2f2', border: '1px solid #d5d9d9', borderRadius: '8px' }}
              >
                {[1,2,3,4,5,6,7,8,9,10].map(num => (
                  <option key={num} value={num}>Qty: {num}</option>
                ))}
              </select>
            </div>

            {/* Success Message */}
            {added && (
              <div className="alert alert-success py-2 mb-3" style={{ fontSize: '13px' }}>
                <i className="bi bi-check-circle me-1"></i> Added to Cart
                <Link to="/cart" className="d-block mt-1" style={{ color: '#007185' }}>View Cart</Link>
              </div>
            )}

            {/* Add to Cart */}
            <button 
              className="btn btn-amazon-yellow w-100 mb-2"
              onClick={handleAddToCart}
              disabled={adding || product.stock <= 0}
            >
              {adding ? <span className="spinner-border spinner-border-sm"></span> : 'Add to Cart'}
            </button>

            {/* Buy Now */}
            <button 
              className="btn w-100 mb-3"
              onClick={handleBuyNow}
              disabled={adding || product.stock <= 0}
              style={{ background: 'linear-gradient(to bottom, #ffb347, #ff9500)', border: '1px solid #c77600', borderRadius: '20px', fontSize: '13px', padding: '10px' }}
            >
              Buy Now
            </button>

            {/* Seller Info */}
            <div style={{ fontSize: '12px' }}>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Ships from</span>
                <span>ShopEase</span>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted">Sold by</span>
                <span style={{ color: '#007185' }}>ShopEase India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
