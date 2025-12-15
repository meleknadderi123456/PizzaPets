import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminReclamations.css";

export default function AdminReclamations() {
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
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
      <h2>📩 Réclamations des utilisateurs</h2>

      {reclamations.length === 0 ? (
        <p>Aucune réclamation</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Email</th>
              <th>Commentaire</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {reclamations.map((rec) => (
              <tr key={rec._id}>
                <td>
                  {rec.user?.nom} {rec.user?.prenom}
                </td>
                <td>{rec.user?.email}</td>
                <td>{rec.comment}</td>
                <td>
                  {new Date(rec.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
