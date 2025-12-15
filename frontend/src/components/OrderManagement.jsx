import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function CommandesAdmin() {
  const [commandes, setCommandes] = useState([]);
  const [editingCommande, setEditingCommande] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    adresse: "",
  });

  const [searchId, setSearchId] = useState(""); // barre de recherche
  const [error, setError] = useState(""); // message si commande introuvable

  // ⚡ Charger toutes les commandes
  const loadCommandes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/commandes");
      setCommandes(res.data);
      setError("");
    } catch (err) {
      console.error("Erreur chargement commandes :", err);
      setError("Impossible de charger les commandes");
    }
  };

  useEffect(() => {
    loadCommandes();
  }, []);

  // ⚡ Rechercher une commande par ID
  const searchCommande = async () => {
    if (!searchId) return loadCommandes();
    try {
      const res = await axios.get(`http://localhost:5000/api/commandes/${searchId}`);
      setCommandes([res.data]);
      setError("");
    } catch (err) {
      console.error("Erreur recherche :", err);
      setCommandes([]);
      setError("Commande introuvable !");
    }
  };

  // ⚡ Supprimer une commande
  const deleteCommande = async (id) => {
    const result = await Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Vous ne pourrez pas revenir en arrière !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer !',
      cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/api/commandes/${id}`);
        setCommandes(commandes.filter((c) => c._id !== id));
        Swal.fire('Supprimé !', 'La commande a été supprimée.', 'success');
      } catch (err) {
        console.error("Erreur suppression :", err);
        Swal.fire('Erreur !', 'Impossible de supprimer la commande.', 'error');
      }
    }
  };

  // ⚡ Modifier une commande
  const startEdit = (commande) => {
    setEditingCommande(commande._id);
    setFormData({
      nom: commande.nom,
      prenom: commande.prenom,
      telephone: commande.telephone,
      adresse: commande.adresse,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveEdit = async () => {
    // ================= CONTROLE DE SAISIE =================
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{2,}$/; // lettres et espaces
    const phoneRegex = /^[0-9]{8}$/; // exemple pour numéro tunisien à 8 chiffres

    if (!nameRegex.test(formData.nom.trim())) {
      return Swal.fire('Erreur', 'Le nom doit contenir au moins 2 lettres et aucun chiffre ni symbole', 'error');
    }
    if (!nameRegex.test(formData.prenom.trim())) {
      return Swal.fire('Erreur', 'Le prénom doit contenir au moins 2 lettres et aucun chiffre ni symbole', 'error');
    }
    if (!phoneRegex.test(formData.telephone.trim())) {
      return Swal.fire('Erreur', 'Le numéro de téléphone doit contenir exactement 8 chiffres', 'error');
    }
    if (!formData.adresse.trim()) {
      return Swal.fire('Erreur', "L'adresse ne peut pas être vide", 'error');
    }
    // =====================================================

    try {
      await axios.put(`http://localhost:5000/api/commandes/${editingCommande}`, formData);
      setEditingCommande(null);
      loadCommandes();
      Swal.fire('Modifié !', 'La commande a été mise à jour.', 'success');
    } catch (err) {
      console.error("Erreur modification :", err);
      Swal.fire('Erreur !', 'Impossible de modifier la commande.', 'error');
    }
  };

  return (
    <div className="commandes-admin" style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h2>📋 Gestion des Commandes</h2>

      {/* Barre de recherche */}
      <div style={{ marginBottom: "20px", display: "flex", maxWidth: "400px" }}>
        <input
          type="text"
          placeholder="Rechercher une commande par ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 15px",
            border: "2px solid #e35c0eff",
            borderRadius: "8px 0 0 8px",
            outline: "none",
            fontSize: "14px",
          }}
        />
        <button
          onClick={searchCommande}
          style={{
            padding: "10px 20px",
            backgroundColor: "#e35c0eff",
            color: "#fff",
            border: "2px solid #e35c0eff",
            borderLeft: "none",
            borderRadius: "0 8px 8px 0",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔍 Rechercher
        </button>
      </div>
      {error && <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>}

      {/* Liste des commandes */}
      {commandes.map((commande) => (
        <div
          key={commande._id}
          style={{
            background: "#111",
            padding: "15px",
            marginBottom: "12px",
            borderRadius: "12px",
            color: "#fff",
          }}
        >
          {editingCommande === commande._id ? (
            <div>
              <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" />
              <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" />
              <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="Téléphone" />
              <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} placeholder="Adresse" />
              <button className="btn-save" onClick={saveEdit}>💾 Sauvegarder</button>
              <button className="btn-cancel" onClick={() => setEditingCommande(null)}>❌ Annuler</button>
            </div>
          ) : (
            <div>
              <p>ID Commande : {commande._id}</p>
              <p>Nom : {commande.nom}</p>
              <p>Prénom : {commande.prenom}</p>
              <p>Téléphone : {commande.telephone}</p>
              <p>Adresse : {commande.adresse}</p>
              <p>Total : {commande.total.toFixed(2)} dt</p>
              <div>
                <button className="btn-edit" onClick={() => startEdit(commande)}>✏ Modifier</button>
                <button className="btn-delete" onClick={() => deleteCommande(commande._id)}>🗑 Supprimer</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}