const express = require("express");
const router = express.Router();
const Commande = require("../models/Commande");

// ➤ Obtenir toutes les commandes
router.get("/", async (req, res) => {
  try {
    const commandes = await Commande.find(); // récupère toutes les commandes
    res.json(commandes);
  } catch (err) {
    console.error("Erreur backend:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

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

// ➤ Modifier une commande par ID
router.put("/:id", async (req, res) => {
  try {
    const { nom, prenom, telephone, adresse } = req.body;

    const updatedCommande = await Commande.findByIdAndUpdate(
      req.params.id,
      { nom, prenom, telephone, adresse },
      { new: true } // retourne la commande mise à jour
    );

    if (!updatedCommande) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    res.json({
      message: "Commande modifiée avec succès",
      commande: updatedCommande
    });
  } catch (err) {
    console.error("Erreur modification :", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ➤ Supprimer une commande par ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedCommande = await Commande.findByIdAndDelete(req.params.id);

    if (!deletedCommande) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    res.json({ message: "Commande supprimée avec succès" });
  } catch (err) {
    console.error("Erreur suppression :", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
