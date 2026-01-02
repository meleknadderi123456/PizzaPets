import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import "./RecuCommande.css";

export default function RecuCommande() {
  const { id } = useParams();
  const [commande, setCommande] = useState(null);
  const recuRef = useRef(); // référence pour le PDF
  const navigate = useNavigate();

  // Fonction pour revenir à la page précédente
  const goBack = () => {
    navigate(-1);
  };

  // Charger la commande depuis le backend
  useEffect(() => {
    const loadCommande = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/commandes/${id}`);
        setCommande(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement du reçu", err);
      }
    };
    loadCommande();
  }, [id]);

  // Générer le PDF du reçu
  const downloadPDF = async () => {
    if (!recuRef.current) return;

    const canvas = await html2canvas(recuRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Recu_Commande_${commande._id}.pdf`);
  };

  if (!commande) return <h2>Chargement du reçu...</h2>;

  return (
    <div className="recu-wrapper">
      {/* Bouton retour */}
      <button className="btn-back" onClick={goBack}>
        ← Retour
      </button>

      {/* Contenu du reçu */}
      <div className="recu-container" ref={recuRef}>
        <h1>📄 Reçu de Commande</h1>

        <h3 className="ID">ID Commande : {commande._id}</h3>

        <h2>👤 Informations Client</h2>
        <div className="client-info">
          <p>Nom : {commande.nom}</p>
          <p>Prénom : {commande.prenom}</p>
          <p>Téléphone : {commande.telephone}</p>
          <p>
            {commande.modeLivraison === "livraison"
              ? "Livraison à domicile"
              : "À emporter"}
          </p>
          {commande.modeLivraison === "livraison" && (
            <p>Adresse : {commande.adresse}</p>
          )}
          {/* ===== Mode de paiement ===== */}
          <p>
            Paiement :{" "}
            {commande.modePaiement === "especes"
              ? "Espèces"
              : "Carte bancaire"}
          </p>
        </div>

        <h2>🛒 Détails du Panier</h2>
        {commande.panier.map((item, i) => (
          <div key={i} className="recu-item">
            <p>
              {item.name} {item.size ? `(${item.size})` : ""} — {item.price} dt × {item.quantity}
            </p>
          </div>
        ))}

        <h1>Total : {commande.total.toFixed(2)} dt</h1>
        <p className="Merci">Merci pour votre commande ! 🍕</p>
      </div>

      {/* Bouton télécharger PDF */}
      <button className="reclam-button" onClick={downloadPDF}>
        📥 Télécharger le reçu
      </button>
    </div>
  );
}



