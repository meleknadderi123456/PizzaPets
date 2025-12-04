import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ReclamationsAdmin.css";

export default function ReclamationsAdmin() {

  const [reclamations, setReclamations] = useState([]);

  useEffect(() => {
    loadReclamations();
  }, []);

  const loadReclamations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reclamations");
      setReclamations(res.data);
      console.log("Réclamations :", res.data);
    } catch (error) {
      console.log("Erreur :", error);
    }
  };

  return (
    <div className="complaints-container">

      <h2 className="complaints-title">📢 Toutes les Réclamations</h2>

      {reclamations.length === 0 ? (
        <p className="empty">Aucune réclamation trouvée...</p>
      ) : (
        <div className="table-wrapper">
          <table className="complaints-table styled-table">

            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Commentaire</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {reclamations.map((rec) => (
                <tr key={rec._id}>
                  <td>{rec.user?.nom || "—"}</td>
                  <td>{rec.user?.prenom || "—"}</td>
                  <td>{rec.user?.email || "—"}</td>
                  <td>{rec.comment}</td>
                  <td>{new Date(rec.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}
