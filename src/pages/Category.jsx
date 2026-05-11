import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { categories, getProductsByCategory } from '../data/products';
import { useState } from 'react';
import './Category.css';

const CategoryPage = () => {
  const { category } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const catObj = categories.find(c => c.slug === category);
  const catName = catObj ? catObj.name : category;
  const products = getProductsByCategory(catName);
  const [addedId, setAddedId] = useState(null);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="category-page">
      <div className="main-content">
        <div className="category-title">
          <h2>{catName}</h2>
          <p>{products.length} products available</p>
        </div>
        <div className="category-products-grid">
          {products.map(product => (
            <div className="product-card" key={product.id} onClick={() => navigate(`/product/${product.id}`)}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h4>{product.name}</h4>
                <p className="product-price">₹{product.price}</p>
                <div className="product-rating">
                  {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                  <span>({product.rating})</span>
                </div>
                <button
                  className={`add-cart-btn ${addedId === product.id ? 'added' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                >
                  {addedId === product.id ? 'Added ✓' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
