import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Register from "./Register";
import Swal from "sweetalert2";
import "./Register.css";

function Profile() {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    // Charger local storage au cas où
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Charger profil depuis la base MongoDB
    fetch("http://localhost:5000/user/profile", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data) {
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
        }
      })
      .catch(err => console.error("Erreur API :", err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    Swal.fire({
      icon: "success",
      title: "Déconnexion réussie",
      text: "À bientôt 👋",
    });
    navigate("/");
  };

  // Actions pour les nouveaux boutons
  const handleOrder = () => {
    navigate("/menu"); // redirection vers la page du menu / panier
  };

  const handleClaim = () => {
    Swal.fire({
      icon: "info",
      title: "Réclamation",
      text: "Votre réclamation sera traitée rapidement !",
    });
  };

  // Correspondance champs <-> base MongoDB Users
  const fields = [
    { label: "Nom", key: "nom" },
    { label: "Prénom", key: "prenom" },
    { label: "Email", key: "email" },
    { label: "Adresse", key: "adresse" },
    { label: "Téléphone", key: "telephone" },
  ];

  return (
    <section className="login-section">
      <div className="login-container">
        
        <div className="login-header">
          <h2>Mon Profil</h2>
          <p>Gérez vos informations personnelles</p>
        </div>

        {editing ? (
          <div>
            <Register userId={user._id} />
            <button
              onClick={() => setEditing(false)}
              className="login-button"
              style={{ 
                background: "linear-gradient(135deg, #6c757d, #5a6268)",
                marginTop: "1rem"
              }}
            >
              Annuler la modification
            </button>
          </div>
        ) : (
          <div className="profile-content">

            <div className="profile-info">
              {fields.map((item, i) =>
                user[item.key] ? (
                  <div className="info-item" key={i}>
                    <label className="info-label">{item.label} :</label>
                    <span className="info-value">{user[item.key]}</span>
                  </div>
                ) : null
              )}
            </div>

            <div className="profile-actions">
              <button
                onClick={() => setEditing(true)}
                className="login-button"
                style={{ marginBottom: "1rem" }}
              >
                ✏ Modifier le profil
              </button>

              <button
                onClick={handleLogout}
                className="login-button"
                style={{ marginBottom: "1rem" }}
              >
                🔓 Se déconnecter
              </button>

              {/* Nouveaux boutons */}
              <button
                onClick={handleOrder}
                className="login-button"
                style={{ marginBottom: "1rem", backgroundColor: "#28a745" }}
              >
                🛒 Passer la commande
              </button>

              <button
                onClick={handleClaim}
                className="login-button"
                style={{ backgroundColor: "#ffc107" }}
              >
                ⚠ Réclamer
              </button>

            </div>

          </div>
        )}
      </div>
    </section>
  );
}

export default Profile;
