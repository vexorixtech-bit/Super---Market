import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories, products } from '../data/products';
import './Navbar.css';

function Navbar() {
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const categoriesRef = useRef(null);

  const filtered = searchQuery.trim().length > 0
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setShowCategories(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id) => {
    setSearchQuery('');
    setShowResults(false);
    navigate(`/product/${id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && filtered.length > 0) {
      handleSelect(filtered[0].id);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/home" className="logo">Anbu SuperMarket</Link>
        <div className="categories-wrapper" ref={categoriesRef}>
          <button
            className="categories-btn"
            onClick={() => setShowCategories(!showCategories)}
          >
            Categories
          </button>
          {showCategories && (
            <div className="categories-dropdown">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="category-link"
                  onClick={() => setShowCategories(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="nav-center" ref={searchRef}>
        <input
          type="text"
          className="search-box"
          placeholder="search products"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          onKeyDown={handleKeyDown}
        />
        {showResults && searchQuery.trim().length > 0 && (
          <div className="search-dropdown">
            {filtered.length > 0 ? (
              filtered.slice(0, 8).map(product => (
                <div
                  key={product.id}
                  className="search-result-item"
                  onClick={() => handleSelect(product.id)}
                >
                  <img src={product.image} alt={product.name} />
                  <div>
                    <p className="search-result-name">{product.name}</p>
                    <p className="search-result-cat">{product.category}</p>
                  </div>
                  <span className="search-result-price">₹{product.price}</span>
                </div>
              ))
            ) : (
              <div className="search-no-results">No products found</div>
            )}
          </div>
        )}
        <div className="delivery-text">delivery in 10 minutes</div>
      </div>

      <div className="nav-right">
        <Link to="/cart" className="nav-btn">CART</Link>
        <Link to="/orders" className="nav-btn">ORDERS</Link>
      </div>
    </nav>
  );
}

export default Navbar;
