import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminProfile() {
  const [admin, setAdmin] = useState({ 
    nom: "", 
    email: "", 
    oldMotDePasse: "", // 🔹 ancien mot de passe
    motDePasse: "" 
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Chargement automatique du profil admin
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        console.log("Chargement du profil...");

        const res = await axios.get("http://localhost:5000/api/admin/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("Données reçues:", res.data);

        if (res.data.success) {
          setAdmin({
            nom: res.data.nom,
            email: res.data.email,
            oldMotDePasse: "",
            motDePasse: ""
          });
        } else {
          setMessage("Impossible de charger le profil.");
        }
      } catch (err) {
        console.error("Erreur chargement profil:", err);
        setMessage("Erreur lors du chargement du profil");
      }
    };

    fetchProfile();
  }, []);

  // Gestion des champs du formulaire
  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });

    // Vérification email en temps réel
    if (e.target.name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(e.target.value)) {
        setMessage("L'adresse email n'est pas valide");
      } else if (message.includes("email")) {
        setMessage("");
      }
    }

    // Vérification mot de passe en temps réel
    if (e.target.name === "motDePasse") {
      if (e.target.value && e.target.value.length < 6) {
        setMessage("Le mot de passe doit contenir au moins 6 caractères");
      } else if (message.includes("mot de passe")) {
        setMessage("");
      }
    }
  };

  // Envoi des modifications
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérification email avant envoi
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(admin.email)) {
      setMessage("L'adresse email n'est pas valide");
      return;
    }

    // Vérification mot de passe avant envoi
    if (admin.motDePasse) {
      if (!admin.oldMotDePasse || admin.oldMotDePasse.trim() === "") {
        setMessage("⚠️ Vous devez saisir l'ancien mot de passe pour le changer");
        return; // Stop la soumission
      }
      if (admin.motDePasse.length < 6) {
        setMessage("Le mot de passe doit contenir au moins 6 caractères");
        return; 
      }
    }

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      console.log("📤 Envoi des données:", admin);

      const { nom, email, oldMotDePasse, motDePasse } = admin;
      const payload = { nom, email };
      if (motDePasse.trim() !== "") {
        payload.mot_de_passe = motDePasse;
        payload.old_mot_de_passe = oldMotDePasse;
      }

      const res = await axios.put(
        "http://localhost:5000/api/admin/profile",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Réponse serveur:", res.data);

      if (res.data.success) {
        setMessage("✅ " + res.data.message);
        setAdmin(prev => ({ ...prev, motDePasse: "", oldMotDePasse: "" }));

        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
          console.log("Token mis à jour");
        }

        localStorage.setItem('admin', JSON.stringify(res.data.admin));
        console.log("Données sauvegardées dans localStorage");
      } else {
        setMessage("⚠️ " + (res.data.message || "Mise à jour échouée."));
      }

    } catch (err) {
      console.error("Erreur complète:", err);
      console.error("Détails erreur:", err.response?.data);

      const errorMsg = err.response?.data?.message || "Erreur lors de la mise à jour";
      setMessage(" " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>⚙️ Profil Administrateur</h2>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-group">
          <label>Nom :</label>
          <input 
            type="text" 
            name="nom" 
            value={admin.nom} 
            onChange={handleChange} 
            required 
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Email :</label>
          <input 
            type="email" 
            name="email" 
            value={admin.email} 
            onChange={handleChange} 
            required 
            disabled={loading}
          />
          {admin.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(admin.email) && (
            <p style={{ color: "red", fontSize: "0.9rem" }}>
              L'adresse email n'est pas valide
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Ancien mot de passe :</label>
          <input
            type="password"
            name="oldMotDePasse"
            value={admin.oldMotDePasse}
            onChange={handleChange}
            disabled={loading}
            placeholder="Saisir l'ancien mot de passe"
          />
        </div>

        <div className="form-group">
          <label>Nouveau mot de passe :</label>
          <input 
            type="password" 
            name="motDePasse" 
            value={admin.motDePasse} 
            onChange={handleChange} 
            disabled={loading}
            placeholder="Laisser vide pour ne pas modifier"
            minLength="6"
          />
          <small className="password-hint">
            Minimum 6 caractères
          </small>
          {admin.motDePasse && admin.motDePasse.length < 6 && (
            <p style={{ color: "red", fontSize: "0.9rem" }}>
              Le mot de passe doit contenir au moins 6 caractères
            </p>
          )}
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading}
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>

      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  );
}
