// Amazon-style Product Card Component
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    await addToCart(product.id);
    setAdding(false);
  };

  // Generate consistent rating based on product ID (won't change on re-render)
  // useMemo ensures these values are calculated only once per product
  const { rating, reviews, discount } = useMemo(() => {
    // Use product.id as seed for consistent random values
    const seed = product.id;
    const ratingValue = 3.5 + ((seed * 17) % 15) / 10; // 3.5 to 5.0
    const reviewCount = 100 + ((seed * 137) % 4900);   // 100 to 5000
    const discountValue = 10 + ((seed * 23) % 30);     // 10% to 40%
    
    return {
      rating: ratingValue.toFixed(1),
      reviews: reviewCount,
      discount: discountValue
    };
  }, [product.id]);

  return (
    <div className="card product-card-amazon h-100">
      <Link to={`/product/${product.id}`} className="text-decoration-none">
        
        {/* Product Image */}
        <div className="text-center p-3" style={{ backgroundColor: '#f7f7f7' }}>
          <img 
            src={product.image_url} 
            alt={product.name}
            className="product-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
            }}
          />
        </div>
        
        <div className="card-body">
          {/* Product Title */}
          <h6 className="product-title mb-2">
            {product.name}
          </h6>
          
          {/* Rating */}
          <div className="d-flex align-items-center mb-1">
            <div className="stars me-1">
              {[1,2,3,4,5].map(star => (
                <i 
                  key={star} 
                  className={`bi ${star <= Math.floor(rating) ? 'bi-star-fill' : star - 0.5 <= rating ? 'bi-star-half' : 'bi-star'}`}
                  style={{ fontSize: '12px' }}
                ></i>
              ))}
            </div>
            <Link to={`/product/${product.id}`} className="text-decoration-none" style={{ color: '#007185', fontSize: '12px' }}>
              {reviews.toLocaleString()}
            </Link>
          </div>
          
          {/* Price */}
          <div className="mb-2">
            <span className="price-symbol">₹</span>
            <span className="price-whole">{Math.floor(product.price * 83)}</span>
            <span className="text-muted ms-2" style={{ fontSize: '12px' }}>
              <del>₹{Math.floor(product.price * 83 * 1.4)}</del>
            </span>
            <span className="text-danger ms-2" style={{ fontSize: '12px' }}>
              ({discount}% off)
            </span>
          </div>
          
          {/* Prime & Delivery */}
          <div className="mb-2">
            <span className="prime-badge">
              <i className="bi bi-check-circle-fill me-1"></i>prime
            </span>
          </div>
          <div className="delivery-text">
            FREE Delivery by ShopEase
          </div>
        </div>
      </Link>
      
      {/* Add to Cart Button */}
      <div className="card-footer bg-white border-0 pb-3 pt-0">
        <button 
          className="btn btn-amazon w-100"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? (
            <span className="spinner-border spinner-border-sm me-2"></span>
          ) : (
            <i className="bi bi-cart-plus me-1"></i>
          )}
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
