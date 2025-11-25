import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Register.css";

function Register({ userId }) {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: ""
  });

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      const userData = localStorage.getItem("user");
      if (userData) {
        const user = JSON.parse(userData);
        setForm({
          nom: user.nom || "",
          prenom: user.prenom || "",
          email: user.email || "",
          adresse: user.adresse || "",
          telephone: user.telephone || ""
        });
      }
    }
  }, [userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Vérification mot de passe minimum 8 caractères
    if (newPassword.length < 8) {
      Swal.fire({
        icon: "error",
        title: "Mot de passe trop court",
        text: "Le mot de passe doit contenir au moins 8 caractères",
      });
      return; // Stop la soumission
    }

    setLoading(true);

    try {
      if (userId) {
        const token = localStorage.getItem("token");
        const res = await axios.put(
          "http://localhost:5000/api/auth/update-profile",
          { ...form, oldPassword, newPassword },
          {
            headers: { 
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            }
          }
        );

        Swal.fire({
          icon: "success",
          title: "Profil mis à jour ✨",
          text: res.data.message
        });

        const updatedUser = {
          ...JSON.parse(localStorage.getItem("user")),
          ...form
        };
        localStorage.setItem("user", JSON.stringify(updatedUser));

      } else {
        const res = await axios.post(
          "http://localhost:5000/api/auth/register",
          { ...form, mot_de_passe: newPassword }
        );

        Swal.fire({
          icon: "success",
          title: "Compte créé 🎉",
          text: res.data.message,
        }).then(() => navigate("/login"));
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: err.response?.data?.message || "Une erreur est survenue",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>{userId ? "Modifier mon profil" : "Inscription"}</h2>
          <p>
            {userId
              ? "Modifiez vos informations personnelles"
              : "Créez votre compte pour continuer"}
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>

          <label>Nom *</label>
          <input
            className="form-input"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            required
          />

          <label>Prénom *</label>
          <input
            className="form-input"
            name="prenom"
            value={form.prenom}
            onChange={handleChange}
            required
          />

          <label>Email *</label>
          <input
            className="form-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {userId && (
            <>
              <label>Ancien mot de passe</label>
              <input
                className="form-input"
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required={userId}
              />
            </>
          )}

          <label>{userId ? "Nouveau mot de passe" : "Mot de passe *"}</label>
          <input
            className="form-input"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required={!userId}
          />
          {/* ✅ Message temps réel si mot de passe trop court */}
          {newPassword && newPassword.length < 8 && (
            <p style={{ color: "red", fontSize: "0.9rem" }}>
              Le mot de passe doit contenir au moins 8 caractères
            </p>
          )}

          <label>Adresse</label>
          <input
            className="form-input"
            name="adresse"
            value={form.adresse}
            onChange={handleChange}
          />

          <label>Téléphone</label>
          <input
            className="form-input"
            name="telephone"
            value={form.telephone}
            onChange={handleChange}
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading
              ? "Traitement..."
              : userId
                ? "Enregistrer les modifications"
                : "Créer mon compte"}
          </button>
        </form>

        <div className="login-footer">
          {userId ? (
            <p><a href="/profile" className="login-link">Retour au profil</a></p>
          ) : (
            <p>Déjà un compte ? <a href="/login" className="login-link">Se connecter</a></p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Register;
