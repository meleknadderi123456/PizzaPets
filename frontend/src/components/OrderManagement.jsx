import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/admin/orders/${orderId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders(); // Recharger les commandes
      alert('Statut mis à jour !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour');
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="management-section">
      <h2>Gestion des Commandes</h2>
      
      <div className="orders-grid">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <h3>Commande #{order._id.slice(-6)}</h3>
              <span className={`status-badge status-${order.status}`}>
                {order.status}
              </span>
            </div>
            
            <div className="order-details">
              <p><strong>Client:</strong> {order.user?.nom} {order.user?.prenom}</p>
              <p><strong>Total:</strong> {order.total} €</p>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              
              <div className="order-items">
                <strong>Articles:</strong>
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    {item.pizza?.nom} x {item.quantity}
                  </div>
                ))}
              </div>
            </div>

            <div className="order-actions">
              <select 
                value={order.status}
                onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                className="status-select"
              >
                <option value="en attente">En attente</option>
                <option value="confirmée">Confirmée</option>
                <option value="en preparation">En préparation</option>
                <option value="en livraison">En livraison</option>
                <option value="livrée">Livrée</option>
                <option value="annulée">Annulée</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}