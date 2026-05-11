import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Cart.css';

const paymentMethods = [
  { id: 'cod', name: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive' },
  { id: 'upi', name: 'UPI Payment', icon: '📱', desc: 'GPay, PhonePe, Paytm' },
  { id: 'debit', name: 'Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { id: 'credit', name: 'Credit Card', icon: '💳', desc: 'All major credit cards' },
  { id: 'netbanking', name: 'Net Banking', icon: '🏦', desc: 'All major banks' },
  { id: 'wallet', name: 'Wallet', icon: '👛', desc: 'Paytm, Mobikwik, Freecharge' },
];

const Cart = () => {
  const { cartItems, updateQuantity, getCartTotal, placeOrder } = useCart();
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('cod');

  const deliveryCharge = getCartTotal() >= 500 ? 0 : 40;
  const finalTotal = getCartTotal() + deliveryCharge;

  const handlePlaceOrder = () => {
    placeOrder(finalTotal);
    navigate('/orders');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="main-content">
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/home" className="shop-now-btn">Shop Now</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="main-content">
        <h2 className="cart-title">Shopping Cart</h2>
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-left">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-quantity">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">₹{item.price} each</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>₹{getCartTotal()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charge</span>
              <span className={deliveryCharge === 0 ? 'free' : ''}>
                {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
              </span>
            </div>
            {deliveryCharge > 0 && (
              <div className="delivery-info">
                Add ₹{500 - getCartTotal()} more for FREE delivery
              </div>
            )}
            <div className="summary-total">
              <span>Total</span>
              <span>₹{finalTotal}</span>
            </div>

            <div className="payment-section">
              <h4>Select Payment Method</h4>
              <div className="payment-options">
                {paymentMethods.map(method => (
                  <label
                    key={method.id}
                    className={`payment-option ${selectedPayment === method.id ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={() => setSelectedPayment(method.id)}
                    />
                    <div className="payment-details">
                      <span className="payment-icon">{method.icon}</span>
                      <div>
                        <span className="payment-name">{method.name}</span>
                        <span className="payment-desc">{method.desc}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order • ₹{finalTotal}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
