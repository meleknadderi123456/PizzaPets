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

    // Charger les données locales si disponibles
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // 🎯 Récupérer les vraies données du backend
    fetch("http://localhost:5000/user/profile", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log("Données reçues :", data); // DEBUG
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

  const fields = [
    { label: "Nom", key: "lastname" },
    { label: "Prénom", key: "firstname" },
    { label: "Email", key: "email" },
    { label: "Adresse", key: "address" },
    { label: "Téléphone", key: "phone" },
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
              {fields.map((item, i) => (
                <div className="info-item" key={i}>
                  <label className="info-label">{item.label} :</label>
                  <span className="info-value">
                    {user[item.key] || "Non renseigné"}
                  </span>
                </div>
              ))}
            </div>

            <div className="profile-actions">
              <button 
                onClick={() => setEditing(true)}
                className="login-button"
                style={{ marginBottom: "2rem" }}
              >
                ✏ Modifier le profil
              </button>

              <button 
                onClick={handleLogout}
                className="login-button"
              >
                🔓 Se déconnecter
              </button>

            </div>

          </div>
        )}
      </div>
    </section>
  );
}

export default Profile;
