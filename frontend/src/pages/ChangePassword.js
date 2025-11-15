import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ChangePassword.css";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.put(
        "http://localhost:5000/api/auth/change-password", // ✔ route correcte
        {
          ancien_mot_de_passe: oldPassword,       // ✔ clé backend
          nouveau_mot_de_passe: newPassword,      // ✔ clé backend
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Mot de passe modifié avec succès 🎉");
      navigate("/profile");

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Erreur lors du changement de mot de passe"
      );
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Changer mon mot de passe</h2>
          <p>Sécurisez votre compte avec un nouveau mot de passe</p>
        </div>

        <form className="login-form" onSubmit={handleChangePassword}>
          <div className="form-group">
            <input
              type="password"
              placeholder="Ancien mot de passe"
              className="form-input"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Nouveau mot de passe"
              className="form-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <button className="login-button" type="submit">
            Modifier mon mot de passe
          </button>

          <div className="login-footer">
            <p>
              <a href="/profile" className="login-link">Retour au profil</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ChangePassword;
