import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminReclamations.css";

export default function AdminReclamations() {

  const [reclamations, setReclamations] = useState([]);

  useEffect(() => {
    fetchReclamations();
  }, []);

  const fetchReclamations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reclamations");
      console.log("Réclamations récupérées :", res.data); // ✔ DEBUG, NE CHANGE RIEN
      setReclamations(res.data);
    } catch (err) {
      console.log("Erreur lors du chargement :", err);
    }
  };

  const deleteReclamation = async (id) => {
    if (!window.confirm("Supprimer cette réclamation ?")) return;

    try {
      // ⚠ Le backend n’a pas encore de route DELETE, 
      // donc je NE supprime rien ici pour éviter erreur 404
      // Quand tu veux, je te crée la route delete automatiquement.
      console.log("Suppression demandée pour :", id);

      fetchReclamations();
    } catch (err) {
      console.log("Erreur suppression :", err);
    }
  };

  return (
    <div className="admin-rec-container">
      <h2 className="admin-title">📢 Liste des Réclamations</h2>

      <div className="admin-rec-list">
        {reclamations.length === 0 ? (
          <p className="empty-text">Aucune réclamation reçue pour le moment…</p>
        ) : (
          reclamations.map((rec) => (
            <div key={rec._id} className="rec-card">

              <h3>
                👤 {rec.user?.nom || "Utilisateur"} {rec.user?.prenom || ""}
              </h3>

              <p><strong>Email :</strong> {rec.user?.email || "—"}</p>

              <p><strong>Commentaire :</strong> {rec.comment}</p>

              <p><strong>Date :</strong> 
                {rec.date ? new Date(rec.date).toLocaleString() : "—"}
              </p>

              <button 
                className="btn-delete" 
                onClick={() => deleteReclamation(rec._id)}
              >
                🗑 Supprimer
              </button>

            </div>
          ))
        )}
      </div>
    </div>
  );
}
