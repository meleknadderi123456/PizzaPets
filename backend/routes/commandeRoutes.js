const express = require("express");
const router = express.Router();
const Commande = require("../models/Commande");

// ➤ Créer une commande
router.post("/", async (req, res) => {
  try {
    const { nom, prenom, telephone, adresse, panier, total } = req.body;

    if (!nom || !prenom || !telephone || !adresse || !panier || panier.length === 0) {
      return res.status(400).json({ message: "Données de commande invalides" });
    }

    const commande = new Commande({
      nom,
      prenom,
      telephone,
      adresse,
      panier,
      total
    });

    const saved = await commande.save();

    res.status(201).json({
      message: "Commande enregistrée avec succès",
      commandeId: saved._id
    });

  } catch (err) {
    console.error("Erreur backend:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ➤ Obtenir une commande par ID (pour Reçu)
router.get("/:id", async (req, res) => {
  try {
    const commande = await Commande.findById(req.params.id);

    if (!commande) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    res.json(commande);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
