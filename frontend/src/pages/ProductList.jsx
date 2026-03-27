// Amazon-style Product List Page
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import * as api from '../services/api';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await api.getProducts();
        setProducts(data);
        setFilteredProducts(data);
        const uniqueCategories = [...new Set(data.map(p => p.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products when category changes
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, products]);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-3 px-lg-5 py-3">
      
      {/* Results Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <span style={{ fontSize: '14px' }}>
            {selectedCategory === 'all' ? (
              <>Showing <span className="fw-bold">1-{filteredProducts.length}</span> of over <span className="fw-bold">{filteredProducts.length}</span> results</>
            ) : (
              <>Results for <span className="fw-bold text-warning">"{selectedCategory}"</span></>
            )}
          </span>
        </div>
        
        {/* Sort Dropdown */}
        <div>
          <select className="form-select form-select-sm" style={{ fontSize: '13px', width: 'auto' }}>
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Avg. Customer Review</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="row">
        
        {/* Sidebar Filters */}
        <div className="col-lg-2 d-none d-lg-block">
          <div className="mb-4">
            <h6 className="fw-bold mb-2">Department</h6>
            <ul className="list-unstyled" style={{ fontSize: '13px' }}>
              <li 
                className={`py-1 ${selectedCategory === 'all' ? 'fw-bold' : ''}`} 
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </li>
              {categories.map(cat => (
                <li 
                  key={cat} 
                  className={`py-1 ${selectedCategory === cat ? 'fw-bold' : ''}`}
                  style={{ cursor: 'pointer', paddingLeft: '10px' }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold mb-2">Customer Review</h6>
            <div style={{ fontSize: '13px' }}>
              {[4, 3, 2, 1].map(stars => (
                <div key={stars} className="d-flex align-items-center py-1" style={{ cursor: 'pointer' }}>
                  <div className="stars me-1">
                    {[1,2,3,4,5].map(s => (
                      <i key={s} className={`bi ${s <= stars ? 'bi-star-fill' : 'bi-star'}`} style={{ fontSize: '12px' }}></i>
                    ))}
                  </div>
                  <span>& Up</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold mb-2">Price</h6>
            <ul className="list-unstyled" style={{ fontSize: '13px' }}>
              <li className="py-1" style={{ cursor: 'pointer' }}>Under ₹1,000</li>
              <li className="py-1" style={{ cursor: 'pointer' }}>₹1,000 - ₹5,000</li>
              <li className="py-1" style={{ cursor: 'pointer' }}>₹5,000 - ₹10,000</li>
              <li className="py-1" style={{ cursor: 'pointer' }}>Over ₹10,000</li>
            </ul>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold mb-2">Delivery Day</h6>
            <div style={{ fontSize: '13px' }}>
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="prime" />
                <label className="form-check-label" htmlFor="prime">Get It Today</label>
              </div>
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="tomorrow" />
                <label className="form-check-label" htmlFor="tomorrow">Get It Tomorrow</label>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="col-lg-10">
          
          {/* Category Pills (Mobile) */}
          <div className="d-lg-none mb-3 overflow-auto">
            <div className="d-flex gap-2">
              <button 
                className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-dark' : 'btn-outline-secondary'}`}
                onClick={() => setSelectedCategory('all')}
              >
                All
              </button>
              {categories.map(cat => (
                <button 
                  key={cat}
                  className={`btn btn-sm ${selectedCategory === cat ? 'btn-dark' : 'btn-outline-secondary'}`}
                  onClick={() => setSelectedCategory(cat)}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-3">
            {filteredProducts.map(product => (
              <div className="col" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-search display-1 text-muted"></i>
              <h5 className="mt-3 text-muted">No products found</h5>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
