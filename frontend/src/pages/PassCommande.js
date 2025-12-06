import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PassCommande.css"

export default function Pass_commande() {
  const location = useLocation();
  const navigate = useNavigate();

  const cart = location.state?.cart || [];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    adresse: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validerCommande = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/commandes", {
        ...formData,
        panier: cart,
        total,
      });

      const id = res.data.commandeId;

      // Aller vers reçu
      navigate(`/recu/${id}`);
    } catch (err) {
      console.error("Erreur validation:", err);
      alert("Erreur lors de l'envoi de la commande");
    }
  };

  return (
    <div className="pass-commande">

      <h2>📝 Finaliser la commande</h2>

      {/* --- Formulaire client --- */}
      <div className="form-client">
        <h3>Informations Client</h3>

        <input type="text" name="nom" placeholder="Nom"
          onChange={handleChange} required />

        <input type="text" name="prenom" placeholder="Prénom"
          onChange={handleChange} required />

        <input type="text" name="telephone" placeholder="Téléphone"
          onChange={handleChange} required />

        <input type="text" name="adresse" placeholder="Adresse"
          onChange={handleChange} required />
      </div>

      {/* --- Résumé panier --- */}
      <div className="resume-panier">
        <h3>🛒 Votre Panier</h3>

        {cart.map((item, i) => (
          <div key={i} className="resume-item">
            <p>
              {item.name} {item.size ? `(${item.size})` : ""}
              — {item.price} dt × {item.quantity}
            </p>
          </div>
        ))}

        <h2>Total : {total.toFixed(2)} dt</h2>
      </div>

      <button className="btn-valider" onClick={validerCommande}>
        ✔ Valider la commande
      </button>
    </div>
  );
}
