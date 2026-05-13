import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';

const statusColors = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getOrders()
      .then(res => setOrders(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading orders...</div>;

  if (!orders.length) {
    return (
      <div className="empty-orders">
        <h2>No orders yet</h2>
        <p>Your order history will appear here</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3>Order #{order.id}</h3>
                <span className="order-date">{new Date(order.created_at).toLocaleDateString()}</span>
              </div>
              <span
                className="order-status"
                style={{ backgroundColor: statusColors[order.status] }}
              >
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
            <div className="order-items">
              {order.items.map(item => (
                <div key={item.id} className="order-item">
                  <img
                    src={item.product.image_url || `https://picsum.photos/seed/${item.product.id}/50/50`}
                    alt={item.product.name}
                  />
                  <span>{item.product.name}</span>
                  <span>×{item.quantity}</span>
                  <span>${parseFloat(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              Total: <strong>${parseFloat(order.total_price).toFixed(2)}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
