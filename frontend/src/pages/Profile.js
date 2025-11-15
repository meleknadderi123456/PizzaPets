import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Register from "./Register";
import Swal from "sweetalert2";
import "./Register.css";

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
    const confirmResult = await Swal.fire({
      icon: "warning",
      title: "Supprimer votre compte ?",
      text: "Cette action est irréversible. Voulez-vous continuer ?",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6"
    });

    if (!confirmResult.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/auth/users/${user._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      await Swal.fire({
        icon: "success",
        title: "Compte supprimé",
        text: "Votre compte a bien été supprimé ❌",
      });

      localStorage.clear();
      navigate("/");

    } catch (err) {
      console.error("Erreur suppression :", err.response?.data || err.message);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: err.response?.data?.message || "Erreur lors de la suppression",
      });
    }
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

            {/* Infos du profil */}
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

            {/* Boutons */}
            <div className="profile-actions">
              <button 
                onClick={() => setEditing(true)}
                className="login-button"
                style={{ marginBottom: "2rem" }}
              >
                ✏ Modifier le profil
              </button>

              {/* Zone Danger */}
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
