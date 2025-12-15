import React, { useState, useEffect } from "react";
import axios from "axios";


export default function ComplaintManagement() {
  const [reclamations, setReclamations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchReclamations();
  }, []);

  const fetchReclamations = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/reclamations", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReclamations(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les réclamations");
      setLoading(false);
    }
  };

 

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="reclamations-container">
      <h2>📩 Gestion des Réclamations</h2>

      {reclamations.length === 0 ? (
        <p>Aucune réclamation</p>
      ) : (
        <div className="complaints-list">
          {reclamations.map((rec) => (
            <div key={rec._id} className={`complaint-card ${rec.status}`}>
              <div className="complaint-header">
                <h3>
                  Réclamation de {rec.user?.nom} {rec.user?.prenom}
                </h3>
                
              </div>

              <div className="complaint-content">
                <p><strong>Message:</strong> {rec.comment}</p>
                <p><strong>Date:</strong> {new Date(rec.date).toLocaleString()}</p>
              </div>

              {rec.status !== "résolue" && (
                <div className="complaint-actions">
                
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
