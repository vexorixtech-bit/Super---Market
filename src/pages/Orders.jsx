import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Orders.css';

const Orders = () => {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="main-content">
          <div className="empty-orders">
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping to see your orders here.</p>
            <Link to="/home" className="shop-now-btn">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="main-content">
        <h2 className="orders-title">My Orders</h2>
        <div className="orders-list">
          {orders.map(order => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <h3>Order #{order.id.toString().slice(-6)}</h3>
                  <p className="order-date">{order.date}</p>
                </div>
                <span className={`order-status status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-items">
                {order.items.map(item => (
                  <div className="order-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="order-item-details">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <span className="order-item-price">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <div className="order-total">
                  <span>Total Amount</span>
                  <span className="order-total-price">₹{order.total}</span>
                </div>
                <p className="payment-mode">Payment: Cash on Delivery</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
