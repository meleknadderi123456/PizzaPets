import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PassCommande.css";
import "./BoutonRetour.css";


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

  const goBack = () => {
    navigate(-1); // Retour à la page précédente
  };

  const validerCommande = async () => {
    // Validation côté frontend
    if (!formData.nom || !formData.prenom || !formData.telephone || !formData.adresse) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    if (cart.length === 0) {
      alert("Votre panier est vide.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/commandes", {
        ...formData,
        panier: cart,
        total,
      });

      const id = res.data.commandeId;

      // Aller vers le reçu
      navigate(`/recu/${id}`);
    } catch (err) {
      console.error("Erreur validation:", err);
      alert("Erreur lors de l'envoi de la commande");
    }
  };

  return (
    <div className="pass-commande">
      {/* Bouton retour */}
      <button className="btn-back" onClick={goBack}>
        ← Retour
      </button>

      <h2>📝 Finaliser la commande</h2>

      {/* --- Formulaire client --- */}
      <div className="form-client">
        <h3>Informations Client</h3>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={formData.prenom}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="adresse"
          placeholder="Adresse"
          value={formData.adresse}
          onChange={handleChange}
          required
        />
      </div>

      {/* --- Résumé panier --- */}
      <div className="resume-panier">
        <h3>🛒 Votre Panier</h3>
        {cart.length === 0 && <p>Votre panier est vide.</p>}

        {cart.map((item, i) => (
          <div key={i} className="resume-item">
            <p>
              {item.name} {item.size ? `(${item.size})` : ""} — {item.price} dt × {item.quantity}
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
