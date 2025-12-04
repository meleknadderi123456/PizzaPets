import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Reclamation.css";

function Reclamation() {
  const [comment, setComment] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!comment) {
      Swal.fire("⚠️ Erreur", "Veuillez écrire un commentaire.", "error");
      return;
    }

    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/reclamations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        comment
      })
    })
      .then(res => res.json())
      .then(() => {
        Swal.fire(
          "Réclamation envoyée ✔",
          "Nous avons bien reçu votre demande.",
          "success"
        );
        navigate("/profile");
      })
      .catch(() => {
        Swal.fire("Erreur", "Impossible d'envoyer la réclamation.", "error");
      });
  };

  return (
    <div className="reclam-container">
      <div className="reclam-card">
        
        <h1 className="reclam-title">⚠ Déposer une Réclamation</h1>
        <p className="reclam-subtitle">
          Décrivez le problème rencontré.<br/>
          Nous vous répondrons dans les plus brefs délais.
        </p>

        <form onSubmit={handleSubmit}>

          <label className="reclam-label">
            Expliquez brièvement votre problème :
          </label>

          <textarea
            className="reclam-textarea"
            placeholder="Écrivez ici..."
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>

          <button type="submit" className="reclam-button">
            ENVOYER LA RÉCLAMATION
          </button>

        </form>
      </div>
    </div>
  );
}

export default Reclamation;

