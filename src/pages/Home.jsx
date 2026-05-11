import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { categories, getRandomProducts } from '../data/products';
import './Home.css';

const banners = [
  { title: 'MEGA SALE', subtitle: 'Up to 50% OFF on Fresh Groceries', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=400&fit=crop' },
  { title: 'FLAT 30% OFF', subtitle: 'On All Ready-to-Eat Snacks', image: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=1200&h=400&fit=crop' },
  { title: 'FESTIVE OFFERS', subtitle: 'Special Combo Packs Available', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop' },
  { title: 'HOME DELIVERY', subtitle: 'Free Delivery on Orders Above ₹500', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1200&h=400&fit=crop'},
  { title: 'BEST PRICES', subtitle: 'Personal Care Products Starting ₹45', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&h=400&fit=crop' },
  { title: 'NEW ARRIVALS', subtitle: 'Kitchen Tools & Storage Items', image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=1200&h=400&fit=crop' },
];

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="product-price">₹{product.price}</p>
        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          <span>({product.rating})</span>
        </div>
        <button className={`add-cart-btn ${added ? 'added' : ''}`} onClick={handleAddToCart}>
          {added ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const bannerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (bannerRef.current) {
      bannerRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
  }, [currentSlide]);

  const [mixedProducts] = useState(() => getRandomProducts(50));

  return (
    <div className="home-page">
      <div className="main-content">
        <div className="banner-container">
          <div className="banner-slider" ref={bannerRef}>
            {banners.map((banner, index) => (
              <div key={index} className="banner-slide" style={{ backgroundImage: `url(${banner.image})` }}>
                <div className="banner-overlay" style={{ background: banner.overlay }}></div>
                <div className="banner-content">
                  <h2 className="banner-title">{banner.title}</h2>
                  <p className="banner-subtitle">{banner.subtitle}</p>
                  <span className="banner-badge" style={{ color: banner.accent }}>SHOP NOW</span>
                </div>
              </div>
            ))}
          </div>
          <div className="banner-dots">
            {banners.map((_, index) => (
              <span
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        <div className="category-grid-section">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {categories.map(cat => (
              <div
                key={cat.slug}
                className="category-card"
                onClick={() => navigate(`/category/${cat.slug}`)}
              >
                <img src={cat.image} alt={cat.name} />
                <div className="category-card-overlay">
                  <h3>{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mixed-section">
          <h3 className="section-title">All Products</h3>
          <div className="products-grid">
            {mixedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
