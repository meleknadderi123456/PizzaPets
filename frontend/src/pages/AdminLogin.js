import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";     // ⬅️ Import SweetAlert2
import './Register.css';

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // 🔹 Vérification mot de passe avant envoi
    if (password.length < 6) {
      Swal.fire({
        icon: "error",
        title: "Mot de passe trop court",
        text: "Le mot de passe doit contenir au moins 6 caractères",
      });
      return; // Stop la soumission
    }

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, mot_de_passe: password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem("token", data.token);

        Swal.fire({
          icon: "success",
          title: "Connexion réussie 🎉",
          text: "Bienvenue sur le tableau de bord administrateur",
          timer: 1800,
          showConfirmButton: false,
        }).then(() => {
          navigate("/Admin-dashbord");
        });

      } else {
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: data.message || "Email ou mot de passe incorrect",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erreur serveur",
        text: "Impossible de contacter le serveur",
      });
    }
  };

  return (
    <div className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Connexion Administrateur</h2>
          <p>Entrez vos informations pour accéder à votre espace admin</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@pizza.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              required
            />
            {/* 🔹 Message temps réel */}
            {password && password.length < 6 && (
              <p style={{ color: "red", fontSize: "0.9rem" }}>
                Le mot de passe doit contenir au moins 6 caractères
              </p>
            )}
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>
        </form>

      </div>
    </div>
  );
}
