import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { getProductById, getSimilarProducts } from '../data/products';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);
  const similarProducts = product ? getSimilarProducts(parseInt(id), product.category, 5) : [];
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [id]);

  if (!product) {
    return (
      <div className="product-page">
        <div className="not-found">Product not found</div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-page">
      <div className="product-scroll-container" ref={scrollRef}>
        <div className="product-container">
          <div className="product-details">
            <div className="product-image-section">
              <img src={product.image} alt={product.name} />
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            <div className="product-info-section">
              <h2>{product.name}</h2>
              <p className="product-category">{product.category}</p>
              <div className="product-rating-large">
                {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                <span>{product.rating} rating</span>
              </div>
              <p className="product-price-large">₹{product.price}</p>
              <button className={`add-cart-large ${added ? 'added' : ''}`} onClick={handleAddToCart}>
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
            </div>
          </div>

          <div className="similar-products">
            <h3>Similar Products</h3>
            <div className="similar-scroll">
              {similarProducts.map(simProduct => (
                <div className="product-card" key={simProduct.id} onClick={() => navigate(`/product/${simProduct.id}`)}>
                  <img src={simProduct.image} alt={simProduct.name} />
                  <div className="product-info">
                    <h4>{simProduct.name}</h4>
                    <p className="product-price">₹{simProduct.price}</p>
                    <div className="product-rating">
                      {'★'.repeat(Math.floor(simProduct.rating))}{'☆'.repeat(5 - Math.floor(simProduct.rating))}
                      <span>({simProduct.rating})</span>
                    </div>
                    <button
                      className="add-cart-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(simProduct);
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
