// Amazon-style Navbar Component
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    // For now, just navigate to home
    navigate('/');
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark navbar-amazon py-2">
        <div className="container-fluid px-3 px-lg-5">
          
          {/* Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center me-4">
            <span className="fs-4 fw-bold text-white">
              shop<span style={{ color: '#febd69' }}>Ease</span>
            </span>
            <span className="text-secondary ms-1" style={{ fontSize: '12px' }}>.in</span>
          </Link>

          {/* Deliver To */}
          <div className="d-none d-lg-flex align-items-center text-white me-3" style={{ fontSize: '13px' }}>
            <i className="bi bi-geo-alt-fill me-1"></i>
            <div>
              <div className="text-secondary" style={{ fontSize: '11px' }}>Deliver to</div>
              <div className="fw-bold">India</div>
            </div>
          </div>

          {/* Search Bar */}
          <form className="search-bar d-flex mx-2 mx-lg-4" onSubmit={handleSearch}>
            <div className="input-group">
              <select className="form-select d-none d-md-block" style={{ maxWidth: '80px', backgroundColor: '#e6e6e6', border: 'none', borderRadius: '4px 0 0 4px', fontSize: '12px' }}>
                <option>All</option>
              </select>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-search" type="submit">
                <i className="bi bi-search text-dark fs-5"></i>
              </button>
            </div>
          </form>

          {/* Right Side Items */}
          <div className="d-flex align-items-center">
            
            {/* Language */}
            <div className="d-none d-lg-block text-white me-3" style={{ fontSize: '13px' }}>
              <span className="fw-bold">EN</span>
              <i className="bi bi-caret-down-fill ms-1" style={{ fontSize: '10px' }}></i>
            </div>

            {/* Account */}
            <div className="d-none d-lg-block text-white me-3" style={{ fontSize: '13px', cursor: 'pointer' }}>
              <div className="text-secondary" style={{ fontSize: '11px' }}>Hello, sign in</div>
              <div className="fw-bold">Account & Lists <i className="bi bi-caret-down-fill" style={{ fontSize: '10px' }}></i></div>
            </div>

            {/* Returns */}
            <div className="d-none d-lg-block text-white me-3" style={{ fontSize: '13px', cursor: 'pointer' }}>
              <div className="text-secondary" style={{ fontSize: '11px' }}>Returns</div>
              <div className="fw-bold">& Orders</div>
            </div>

            {/* Cart */}
            <Link to="/cart" className="d-flex align-items-center text-white text-decoration-none">
              <div className="position-relative">
                <i className="bi bi-cart3 fs-3"></i>
                <span 
                  className="position-absolute badge rounded-pill bg-warning text-dark"
                  style={{ top: '-5px', right: '-10px', fontSize: '14px', fontWeight: 'bold' }}
                >
                  {itemCount}
                </span>
              </div>
              <span className="fw-bold ms-1 d-none d-lg-block">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Bottom Category Nav */}
      <div className="category-nav">
        <div className="container-fluid px-3 px-lg-5">
          <div className="d-flex align-items-center overflow-auto">
            <Link to="/" className="d-flex align-items-center">
              <i className="bi bi-list me-1"></i> All
            </Link>
            <Link to="/">Today's Deals</Link>
            <Link to="/">Customer Service</Link>
            <Link to="/">Gift Cards</Link>
            <Link to="/">Sell</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
