import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./PassCommande.css";
import "./BoutonRetour.css";

/* ================= VALIDATION CARTE (FRONTEND ONLY) ================= */
const isValidCardNumber = (num) =>
  /^[0-9]{16}$/.test(num.replace(/\s/g, ""));

const isValidCardName = (name) =>
  /^[A-Za-zÀ-ÿ\s]+$/.test(name);

const isValidExpiry = (date) => {
  if (!/^\d{2}\/\d{2}$/.test(date)) return false;

  const [mm, yy] = date.split("/");
  const month = parseInt(mm, 10);
  const year = parseInt("20" + yy, 10);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const expiry = new Date(year, month);

  return expiry > now;
};

const isValidCVC = (cvc) => /^[0-9]{3}$/.test(cvc);
/* ==================================================================== */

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
    modePaiement: "especes",
  });

  /* ================= MODAL CARTE ================= */
  const [showCardModal, setShowCardModal] = useState(false);
  const [cardData, setCardData] = useState({
    numero: "",
    nom: "",
    expiration: "",
    cvc: "",
  });

  /* ================= VALIDATION CLIENT ================= */
  const isOnlyLetters = (text) => /^[A-Za-zÀ-ÿ\s]+$/.test(text);
  const isValidPhone = (phone) => /^[0-9]{8}$/.test(phone);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "modePaiement" && value === "carte") {
      setShowCardModal(true);
    }
  };

  const goBack = () => navigate(-1);

  /* ================= CONFIRMATION CARTE ================= */
  const confirmerCarte = () => {
    if (!isValidCardNumber(cardData.numero)) {
      Swal.fire("Erreur", "Numéro de carte invalide", "error");
      return;
    }

    if (!isValidCardName(cardData.nom)) {
      Swal.fire("Erreur", "Nom sur la carte invalide", "error");
      return;
    }

    if (!isValidExpiry(cardData.expiration)) {
      Swal.fire("Erreur", "Date d'expiration invalide", "error");
      return;
    }

    if (!isValidCVC(cardData.cvc)) {
      Swal.fire("Erreur", "CVC invalide", "error");
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Carte validée",
      text: "Informations correctes",
      timer: 1200,
      showConfirmButton: false,
    });

    setShowCardModal(false);
  };

  /* ================= VALIDATION COMMANDE ================= */
  const validerCommande = async () => {
    if (
      !formData.nom ||
      !formData.prenom ||
      !formData.telephone ||
      (formData.modeLivraison === "livraison" && !formData.adresse)
    ) {
      Swal.fire("Champs obligatoires", "Veuillez remplir tous les champs", "warning");
      return;
    }

    if (!isOnlyLetters(formData.nom) || !isOnlyLetters(formData.prenom)) {
      Swal.fire("Erreur", "Nom et prénom : lettres seulement", "error");
      return;
    }

    if (!isValidPhone(formData.telephone)) {
      Swal.fire("Erreur", "Téléphone invalide (8 chiffres)", "error");
      return;
    }

    if (cart.length === 0) {
      Swal.fire("Panier vide", "Votre panier est vide", "error");
      return;
    }

    if (
      formData.modePaiement === "carte" &&
      (!cardData.numero ||
        !cardData.nom ||
        !cardData.expiration ||
        !cardData.cvc)
    ) {
      Swal.fire("Carte bancaire", "Veuillez confirmer la carte", "error");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/commandes", {
        ...formData,
        carte: formData.modePaiement === "carte" ? cardData : null,
        panier: cart,
        total,
      });

      Swal.fire({
        icon: "success",
        title: "Commande validée 🎉",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate(`/recu/${res.data.commandeId}`);
      }, 2000);
    } catch {
      Swal.fire("Erreur", "Erreur lors de l'envoi", "error");
    }
  };

  const annulerCommande = () => {
    Swal.fire({
      title: "Annuler la commande ?",
      icon: "warning",
      showCancelButton: true,
    }).then((res) => {
      if (res.isConfirmed) navigate("/");
    });
  };

  return (
    <div className="pass-commande">
      <button className="btn-back" onClick={goBack}>← Retour</button>
      <h2>📝 Finaliser la commande</h2>

      {/* CLIENT */}
      <div className="form-client">
        <h3>Informations Client</h3>
        <input name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} />
        <input name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} />
        <input name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} />
        {formData.modeLivraison === "livraison" && (
          <input name="adresse" placeholder="Adresse" value={formData.adresse} onChange={handleChange} />
        )}
      </div>

      {/* LIVRAISON */}
      <div className="mode-livraison">
        <h3>🚚 Livraison</h3>
        <label><input type="radio" name="modeLivraison" value="livraison" checked={formData.modeLivraison==="livraison"} onChange={handleChange}/> Livraison</label>
        <label><input type="radio" name="modeLivraison" value="emporter" checked={formData.modeLivraison==="emporter"} onChange={handleChange}/> À emporter</label>
      </div>

      {/* PAIEMENT */}
      <div className="mode-paiement">
        <h3>💳 Paiement</h3>
        <label><input type="radio" name="modePaiement" value="especes" checked={formData.modePaiement==="especes"} onChange={handleChange}/> Espèces</label>
        <label><input type="radio" name="modePaiement" value="carte" checked={formData.modePaiement==="carte"} onChange={handleChange}/> Carte bancaire</label>
      </div>

      {/* PANIER */}
      <div className="resume-panier">
  <h3>🛒 Panier</h3>
  {cart.map((item, i) => (
    <div key={i} className="resume-item">
      <p>{item.name} — {item.price} dt × {item.quantity}</p>
    </div>
  ))}
  <h2>Total : {total.toFixed(2)} dt</h2>
</div>


      <button className="btn-valider" onClick={validerCommande}>✔ Valider</button>
      <button className="btn-annuler" onClick={annulerCommande}>✖ Annuler</button>

      {/* MODAL CARTE */}
      {showCardModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>💳 Carte bancaire</h3>
            <input placeholder="Numéro de carte" value={cardData.numero} onChange={(e)=>setCardData({...cardData,numero:e.target.value})}/>
            <input placeholder="Nom sur la carte" value={cardData.nom} onChange={(e)=>setCardData({...cardData,nom:e.target.value})}/>
            <input placeholder="MM/AA" value={cardData.expiration} onChange={(e)=>setCardData({...cardData,expiration:e.target.value})}/>
            <input type="password" placeholder="CVC" value={cardData.cvc} onChange={(e)=>setCardData({...cardData,cvc:e.target.value})}/>

            <div className="modal-actions">
              <button className="btn-annuler" onClick={()=>{
                setShowCardModal(false);
                setFormData({...formData,modePaiement:"especes"});
              }}>Annuler</button>

              <button className="btn-valider" onClick={confirmerCarte}>Confirmer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
