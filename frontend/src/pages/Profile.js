import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Register from "./Register";
import "./Register.css"; // Utilisation du même CSS

function Profile() {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleDelete = async () => {
    if (!window.confirm("Voulez-vous vraiment supprimer votre compte ? Cette action est irréversible.")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/auth/users/${user._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Compte supprimé ❌");
      localStorage.clear();
      navigate("/");

    } catch (err) {
      console.error("Erreur lors de la suppression :", err.response?.data || err.message);
      alert("Erreur lors de la suppression : " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Mon Profil</h2>
          <p>Gérez vos informations personnelles et vos préférences</p>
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
              {["Nom","Prénom","Email","Adresse","Téléphone"].map((label, i) => (
                <div className="info-item" key={i}>
                  <span className="info-label">{label} :</span>
                  <span className="info-value">
                    {user[label.toLowerCase()] || "Non renseigné"}
                  </span>
                </div>
              ))}
            </div>

            <div className="profile-actions">
              <button 
                onClick={() => setEditing(true)}
                className="login-button"
                style={{ marginBottom: "1rem" }}
              >
                ✏ Modifier le profil
              </button>
              
              <div className="danger-zone">
                <h3 style={{ 
                  color: "#dc3545", 
                  marginBottom: "1rem",
                  borderBottom: "1px solid #dc3545",
                  paddingBottom: "0.5rem"
                }}>
                  Zone de danger
                </h3>
                <button 
                  onClick={handleDelete}
                  className="login-button"
                  style={{ 
                    background: "linear-gradient(135deg, #dc3545, #c82333)",
                    boxShadow: "0 4px 15px rgba(220, 53, 69, 0.3)"
                  }}
                >
                  🗑 Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Profile;
