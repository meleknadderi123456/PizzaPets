const express = require("express");
const router = express.Router();
const Reclamation = require("../models/Reclamation");
const authMiddleware = require("../middleware/authMiddleware");

// 🔹 Ajouter une réclamation (UTILISATEUR)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { comment } = req.body;

    if (!comment) {
      return res.status(400).json({ message: "Le commentaire est obligatoire" });
    }

    const newRec = new Reclamation({
      user: req.user.id,
      comment
    });

    await newRec.save();
    res.json({ message: "Réclamation enregistrée ✔" });

  } catch (err) {
    console.error("Erreur ajout réclamation :", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// 🔹 Récupérer TOUTES les réclamations (ADMIN)
router.get("/", async (req, res) => {
  try {
    const recs = await Reclamation.find()
      .populate("user", "nom prenom email")
      .sort({ date: -1 });

    res.json(recs);

  } catch (err) {
    console.error("Erreur récupération :", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;

