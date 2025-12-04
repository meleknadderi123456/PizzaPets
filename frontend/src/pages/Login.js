import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./Login.css";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    mot_de_passe: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      Swal.fire({
        title: "Connexion réussie ✔",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/profile");
    } catch (err) {
      Swal.fire({
        title: "Erreur",
        text: err.response?.data?.message || "Email ou mot de passe incorrect",
        icon: "error",
      });
    }
  };

  return (
    <div className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Connexion</h2>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            required
            className="form-input"
            onChange={handleChange}
          />

          <label>Mot de passe</label>
          <input
            type="password"
            name="mot_de_passe"
            required
            className="form-input"
            onChange={handleChange}
          />

          <button className="login-button">Se connecter</button>
        </form>

        <div className="login-footer">
          <p>
            Pas de compte ? <Link to="/register">Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
