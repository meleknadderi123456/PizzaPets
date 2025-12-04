import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
    mot_de_passe: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.mot_de_passe.length < 8) {
      Swal.fire("Erreur", "Le mot de passe doit contenir au moins 8 caractères", "error");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);

      Swal.fire("Succès", "Compte créé avec succès 🎉", "success")
        .then(() => navigate("/login"));

    } catch (err) {
      Swal.fire("Erreur", err.response?.data?.message, "error");
    }
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <div className="login-header">
          <h2>Créer un compte</h2>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Nom *</label>
          <input name="nom" required className="form-input" onChange={handleChange} />

          <label>Prénom *</label>
          <input name="prenom" required className="form-input" onChange={handleChange} />

          <label>Email *</label>
          <input type="email" name="email" required className="form-input" onChange={handleChange} />

          <label>Mot de passe *</label>
          <input
            type="password"
            name="mot_de_passe"
            required
            className="form-input"
            onChange={handleChange}
          />

          <label>Adresse</label>
          <input name="adresse" className="form-input" onChange={handleChange} />

          <label>Téléphone</label>
          <input name="telephone" className="form-input" onChange={handleChange} />

          <button className="login-button">Créer un compte</button>
        </form>
      </div>
    </section>
  );
}
