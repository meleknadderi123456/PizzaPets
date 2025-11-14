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
    mot_de_passe: "",
    adresse: "",
    telephone: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Charger les données si modification
  useEffect(() => {
    if (userId) {
      const userData = localStorage.getItem("user");
      if (userData) {
        const user = JSON.parse(userData);
        setForm({
          nom: user.nom || "",
          prenom: user.prenom || "",
          email: user.email || "",
          mot_de_passe: "",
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
    setLoading(true);

    try {
      if (userId) {
        // ----- MODIFICATION -----
        const token = localStorage.getItem("token");

        await axios.put(
          `http://localhost:5000/api/auth/users/${userId}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        Swal.fire({
          title: "Profil mis à jour",
          html: "<b>Modification enregistrée ✔</b>",
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
          toast: true,
          position: "top-end",
        });

        const updatedUser = { ...JSON.parse(localStorage.getItem("user")), ...form };
        localStorage.setItem("user", JSON.stringify(updatedUser));

      } else {
        // ----- INSCRIPTION -----
        await axios.post("http://localhost:5000/api/auth/register", form);

        Swal.fire({
          title: "Inscription réussie",
          html: "<b>Bienvenue parmi nous 🎉</b>",
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
          toast: true,
          position: "top-end",
        });

        navigate("/login");
      }

    } catch (err) {
      Swal.fire({
        title: "Erreur",
        html: "<b>" + (err.response?.data?.message || "Une erreur est survenue") + "</b>",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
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
              : "Rejoignez PizzaPetes et découvrez nos délicieuses pizzas"}
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              className="form-input"
              name="nom"
              placeholder="Nom *"
              value={form.nom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              className="form-input"
              name="prenom"
              placeholder="Prénom *"
              value={form.prenom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              className="form-input"
              name="email"
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              className="form-input"
              type="password"
              name="mot_de_passe"
              placeholder={userId ? "Nouveau mot de passe (laisser vide pour ne pas changer)" : "Mot de passe *"}
              value={form.mot_de_passe}
              onChange={handleChange}
              required={!userId}
            />
          </div>

          <div className="form-group">
            <input
              className="form-input"
              name="adresse"
              placeholder="Adresse"
              value={form.adresse}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              className="form-input"
              name="telephone"
              placeholder="Téléphone"
              value={form.telephone}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? "Traitement..." : (userId ? "Enregistrer les modifications" : "Créer mon compte")}
          </button>
        </form>

        {!userId && (
          <div className="login-footer">
            <p>
              Déjà un compte ?  
              <a href="/login" className="login-link">Se connecter</a>
            </p>
          </div>
        )}

        {userId && (
          <div className="login-footer">
            <p>
              <a href="/profile" className="login-link">Retour au profil</a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Register;
