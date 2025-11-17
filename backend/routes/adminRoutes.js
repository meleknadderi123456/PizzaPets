//adminRoutes.js
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const authAdmin = require("../middleware/authAdmin");

const JWT_SECRET = process.env.JWT_SECRET || "Admin123";


// 🔹 LOGIN (connexion)
router.post("/login", async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Admin non trouvé" });
    }

    const isMatch = await bcrypt.compare(mot_de_passe, admin.mot_de_passe);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Mot de passe incorrect" });
    }

    const token = jwt.sign({ email: admin.email }, JWT_SECRET, { expiresIn: "1h" });

    res.json({
      success: true,
      message: "Connexion réussie",
      token,
      admin: { email: admin.email },
    });
  } catch (err) {
    console.error("Erreur lors de la connexion:", err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});


// 🔹 OBTENIR PROFIL ADMIN
router.get("/profile", authAdmin, async (req, res) => {
  try {
    const email = req.admin.email;
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin non trouvé" });
    }

    res.json({
      success: true,
      email: admin.email,
    });
  } catch (err) {
    console.error("Erreur GET profil:", err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});


// 🔹 MODIFIER PROFIL ADMIN
router.put("/profile", authAdmin, async (req, res) => {
  try {
    const emailFromToken = req.admin.email;
    const { email, mot_de_passe } = req.body;

    const admin = await Admin.findOne({ email: emailFromToken });
    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin non trouvé" });
    }

    // Modification de l'email
    if (email) admin.email = email;

    // Modification du mot de passe si fourni
    if (mot_de_passe && mot_de_passe.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      admin.mot_de_passe = await bcrypt.hash(mot_de_passe, salt);
    }

    await admin.save();

    // Nouveau token si l'email change
    const newToken = jwt.sign({ email: admin.email }, JWT_SECRET, { expiresIn: "1h" });

    res.json({
      success: true,
      message: "Profil mis à jour avec succès",
      admin: { email: admin.email },
      token: newToken,
    });
  } catch (err) {
    console.error("Erreur PUT profil:", err);
    res.status(500).json({ success: false, message: "Erreur lors de la mise à jour du profil" });
  }
});

module.exports = router;
