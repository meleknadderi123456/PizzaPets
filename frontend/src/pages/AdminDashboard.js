import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

// Importation des composants du tableau de bord
import OrderManagement from '../components/OrderManagement.jsx';
import PizzaManagement from '../components/PizzaManagement.jsx';
import UserManagement from '../components/UserManagement.jsx';
import AdminProfile from '../components/AdminProfile.jsx';

// 🔥 Nouveau composant pour afficher les réclamations
import ReclamationsAdmin from '../components/ReclamationsAdmin.jsx';

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('orders');
  const navigate = useNavigate();

  // 🔒 Déconnexion de l'admin
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    navigate('/'); // redirige vers la page d'accueil
  };

  // 🔁 Rendu de la section active
  const renderSection = () => {
    switch (activeSection) {
      case 'orders':
        return <OrderManagement />;

      case 'pizzas':
        return <PizzaManagement />;

      case 'complaints':     // Réclamations
        return <ReclamationsAdmin />;

      case 'users':
        return <UserManagement />;

      case 'profile':
        return <AdminProfile />;

      default:
        return <OrderManagement />;
    }
  };

  return (
    <div className="admin-dashboard">

      {/* Barre latérale */}
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>🍕 PIZZAPETES</h2>
          <p>Administration</p>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeSection === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveSection('orders')}
          >
            📦 Commandes
          </button>

          <button
            className={`nav-item ${activeSection === 'pizzas' ? 'active' : ''}`}
            onClick={() => setActiveSection('pizzas')}
          >
            🍕 Gestion Pizzas
          </button>

          <button
            className={`nav-item ${activeSection === 'complaints' ? 'active' : ''}`}
            onClick={() => setActiveSection('complaints')}
          >
            📢 Réclamations
          </button>

          <button
            className={`nav-item ${activeSection === 'users' ? 'active' : ''}`}
            onClick={() => setActiveSection('users')}
          >
            👥 Utilisateurs
          </button>

          <button
            className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveSection('profile')}
          >
            ⚙️ Profil
          </button>
        </nav>
      </div>

      {/* Contenu principal */}
      <div className="admin-content">
        <header className="admin-header">
          <h1>
            {activeSection === 'orders' && '📦 Gestion des Commandes'}
            {activeSection === 'pizzas' && '🍕 Gestion des Pizzas'}
            {activeSection === 'complaints' && '📢 Gestion des Réclamations'}
            {activeSection === 'users' && '👥 Gestion des Utilisateurs'}
            {activeSection === 'profile' && '⚙️ Profil Administrateur'}
          </h1>

          <div className="admin-actions">
            <span>Admin</span>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
        </header>

        <main className="admin-main">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
