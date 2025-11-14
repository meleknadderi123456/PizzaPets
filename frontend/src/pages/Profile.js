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

  // ---------------------------------------------
  // 🗑 SUPPRESSION AVEC ALERT STYLE LOGIN.JS
  // ---------------------------------------------
  const handleDelete = async () => {
    const confirmDelete = await Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Votre compte sera supprimé définitivement.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (!confirmDelete.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/auth/users/${user._id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // 🔥 ALERT STYLE LOGIN.JS
      Swal.fire({
        title: "Compte supprimé",
        html: "<b>Votre compte a été supprimé avec succès ❌</b>",
        icon: "success",
        timer: 1800,
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        background: "#fff",
      });

      localStorage.clear();
      navigate("/");

    } catch (err) {

      // ❌ ALERT D’ERREUR STYLE LOGIN — SANS localhost
      Swal.fire({
        title: "Erreur",
        html: "<b>Impossible de supprimer votre compte pour le moment.</b>",
        icon: "error",
        timer: 1800,
        toast: true,
        position: "top-end",
        showConfirmButton: false,
      });
    }
  };

  // ---------------------------------------------
  // ✔ MESSAGE APRÈS MODIFICATION DU PROFIL
  // ---------------------------------------------
  const handleProfileUpdated = () => {
    Swal.fire({
      title: "Modifié",
      html: "<b>Profil mis à jour avec succès 👍</b>",
      icon: "success",
      timer: 1800,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
    });

    setEditing(false);
    const updatedUser = JSON.parse(localStorage.getItem("user"));
    if (updatedUser) setUser(updatedUser);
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
            <Register userId={user._id} onProfileUpdated={handleProfileUpdated} />

            <button
              onClick={() => setEditing(false)}
              className="login-button"
              style={{
                background: "linear-gradient(135deg, #6c757d, #5a6268)",
                marginTop: "1rem"
              }}
            >
              Annuler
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

              {/* 🔥 BOUTON SUPPRESSION DU COMPTE */}
              <button
                onClick={handleDelete}
                className="login-button"
                style={{
                  background: "linear-gradient(135deg, #dc3545, #b52a37)"
                }}
              >
                🗑 Supprimer le compte
              </button>

            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Profile;