import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./Login.css";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    mot_de_passe: ""
  });

  const navigate = useNavigate();

  // Gestion générique des champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      // 🔥 SweetAlert Success – Pas de localhost
      Swal.fire({
        title: "Connexion réussie",
        html: "<b>Bienvenue 👋</b>",
        icon: "success",
        timer: 1800,
        showConfirmButton: false,
        background: "#fff",
        iconColor: "#28a745",
        toast: true,
        position: "top-end",
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/profile");

    } catch {
      // ❌ SweetAlert Error
      Swal.fire({
        title: "Erreur",
        html: `
          <div style='font-size:16px;'>
            Email ou mot de passe incorrect ❌
          </div>
        `,
        icon: "error",
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
        background: "#fff"
      });
    }
  };

  return (
    <div className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Connexion</h2>
          <p>Accédez à votre compte</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Votre email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="mot_de_passe"
              placeholder="Votre mot de passe"
              value={formData.mot_de_passe}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>
        </form>

        <div className="login-footer">
          <p>
            Pas encore de compte ?{" "}
            <Link to="/register" className="login-link">
              Créer un compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
