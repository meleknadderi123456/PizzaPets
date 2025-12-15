import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./PassCommande.css";
import "./BoutonRetour.css";

export default function Pass_commande() {
  const location = useLocation();
  const navigate = useNavigate();

  const cart = location.state?.cart || [];
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    adresse: "",
    modeLivraison: "livraison",
  });

  // ✅ AJOUT : fonctions de validation
  const isOnlyLetters = (text) => /^[A-Za-zÀ-ÿ\s]+$/.test(text);
  const isValidPhone = (phone) => /^[0-9]{8}$/.test(phone);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const goBack = () => {
    navigate(-1);
  };

  const validerCommande = async () => {
    // ✅ Champs obligatoires
    if (
      !formData.nom ||
      !formData.prenom ||
      !formData.telephone ||
      (formData.modeLivraison === "livraison" && !formData.adresse)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Champs obligatoires",
        text: "Veuillez remplir tous les champs obligatoires.",
      });
      return;
    }

    // ✅ Nom / Prénom lettres seulement
    if (!isOnlyLetters(formData.nom) || !isOnlyLetters(formData.prenom)) {
      Swal.fire({
        icon: "error",
        title: "Erreur de saisie",
        text: "Le nom et le prénom doivent contenir uniquement des lettres.",
      });
      return;
    }

    // ✅ Téléphone 8 chiffres
    if (!isValidPhone(formData.telephone)) {
      Swal.fire({
        icon: "error",
        title: "Téléphone invalide",
        text: "Le numéro de téléphone doit contenir 8 chiffres.",
      });
      return;
    }

    // ✅ Panier vide
    if (cart.length === 0) {
      Swal.fire({
        icon: "error",
        title: "Panier vide",
        text: "Votre panier est vide.",
      });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/commandes", {
        ...formData,
        panier: cart,
        total,
      });

      Swal.fire({
        icon: "success",
        title: "Commande validée",
        text: "Votre commande a été envoyée avec succès 🎉",
        timer: 2000,
        showConfirmButton: false,
      });

      const id = res.data.commandeId;
      setTimeout(() => {
        navigate(`/recu/${id}`);
      }, 2000);
    } catch (err) {
      console.error("Erreur validation:", err);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Erreur lors de l'envoi de la commande.",
      });
    }
  };
   /* ========= AJOUT : Annuler avec SweetAlert2 ========= */
  const annulerCommande = () => {
    Swal.fire({
      title: "Annuler la commande ?",
      text: "Votre commande sera annulée.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Oui, annuler",
      cancelButtonText: "Non",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(
          "Annulée",
          "Votre commande a été annulée.",
          "success"
        );
        navigate("/", { replace: true });
      }
    });
  };
  return (
    <div className="pass-commande">
      <button className="btn-back" onClick={goBack}>
        ← Retour
      </button>

      <h2>📝 Finaliser la commande</h2>

      <div className="form-client">
        <h3>Informations Client</h3>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
        />

        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={formData.prenom}
          onChange={handleChange}
        />

        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={handleChange}
        />

        {formData.modeLivraison === "livraison" && (
          <input
            type="text"
            name="adresse"
            placeholder="Adresse"
            value={formData.adresse}
            onChange={handleChange}
          />
        )}
      </div>

      <div className="mode-livraison">
        <h3>🚚 Mode de livraison</h3>

        <label>
          <input
            type="radio"
            name="modeLivraison"
            value="livraison"
            checked={formData.modeLivraison === "livraison"}
            onChange={handleChange}
          />
          Livraison à domicile
        </label>

        <label>
          <input
            type="radio"
            name="modeLivraison"
            value="emporter"
            checked={formData.modeLivraison === "emporter"}
            onChange={handleChange}
          />
          À emporter
        </label>
      </div>

      <div className="resume-panier">
        <h3>🛒 Votre Panier</h3>

        {cart.length === 0 && <p>Votre panier est vide.</p>}

        {cart.map((item, i) => (
          <div key={i} className="resume-item">
            <p>
              {item.name} {item.size ? `(${item.size})` : ""} —{" "}
              {item.price} dt × {item.quantity}
            </p>
          </div>
        ))}

        <h2>Total : {total.toFixed(2)} dt</h2>
      </div>

      <button className="btn-valider" onClick={validerCommande}>
        ✔ Valider la commande
      </button>
        <button className="btn-annuler" onClick={annulerCommande}>
        ✖ Annuler la commande
      </button>
    </div>
  );
}
