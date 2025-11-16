import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./ChangePassword.css";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      return Swal.fire({
        icon: "warning",
        title: "Vous n'êtes pas connecté",
        text: "Veuillez vous connecter avant de changer votre mot de passe.",
      });
    }

    try {
      await axios.put(
        "http://localhost:5000/api/auth/update-profile",
        {
          oldPassword: oldPassword,
          newPassword: newPassword,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Mot de passe modifié 🎉",
        text: "Votre mot de passe a été mis à jour avec succès.",
        confirmButtonText: "OK",
      }).then(() => navigate("/profile"));

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text:
          err.response?.data?.message ||
          "Impossible de changer le mot de passe.",
      });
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
            <label>Ancien mot de passe</label>
            <input
              type="password"
              className="form-input"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Entrez votre ancien mot de passe"
              required
            />
          </div>

          <div className="form-group">
            <label>Nouveau mot de passe</label>
            <input
              type="password"
              className="form-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Entrez votre nouveau mot de passe"
              required
            />
          </div>

          <button className="login-button" type="submit">
            Modifier mon mot de passe
          </button>

          <div className="login-footer">
            <p><a href="/profile" className="login-link">Retour au profil</a></p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ChangePassword;
