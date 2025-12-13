const express = require("express");
const router = express.Router();
const Commande = require("../models/Commande");

// ➤ Obtenir toutes les commandes
router.get("/", async (req, res) => {
  try {
    const commandes = await Commande.find().sort({ createdAt: -1 });
    res.json(commandes);
  } catch (err) {
    console.error("Erreur backend:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ➤ Créer une commande
router.post("/", async (req, res) => {
  try {
    const {
      nom,
      prenom,
      telephone,
      adresse,
      modeLivraison,
      panier,
      total
    } = req.body;

    // Validation
    if (
      !nom ||
      !prenom ||
      !telephone ||
      !modeLivraison ||
      !panier ||
      panier.length === 0 ||
      total === undefined
    ) {
      return res.status(400).json({ message: "Données de commande invalides" });
    }

    // Adresse obligatoire seulement si livraison
    if (modeLivraison === "livraison" && !adresse) {
      return res.status(400).json({
        message: "Adresse obligatoire pour la livraison"
      });
    }

    const commande = new Commande({
      nom,
      prenom,
      telephone,
      adresse: modeLivraison === "livraison" ? adresse : "",
      modeLivraison,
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


// ➤ Obtenir une commande par ID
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

// ➤ Modifier une commande
router.put("/:id", async (req, res) => {
  try {
    const updatedCommande = await Commande.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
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

// ➤ Supprimer une commande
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
