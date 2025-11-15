const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const { changePassword } = require("../controllers/authController");

const router = express.Router();

/* ==========================
        INSCRIPTION
========================== */
router.post("/register", async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe, adresse, telephone } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email déjà utilisé" });

    const hashed = await bcrypt.hash(mot_de_passe, 10);

    const user = new User({
      nom,
      prenom,
      email,
      mot_de_passe: hashed,
      adresse,
      telephone,
    });

    await user.save();
    res.json({ message: "Inscription réussie ✅" });

  } catch (err) {
    res.status(500).json({ message: "Erreur d'inscription", error: err.message });
  }
});

/* ==========================
            LOGIN
========================== */
router.post("/login", async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Utilisateur introuvable" });

    const valid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!valid) return res.status(400).json({ message: "Mot de passe incorrect" });

    // 🌟 TOKEN SÉCURISÉ AVEC .ENV
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,   // ✔ sécurisé
      { expiresIn: "24h" }
    );

    res.json({ message: "Connexion réussie ✅", token, user });

  } catch (err) {
    res.status(500).json({ message: "Erreur de connexion", error: err.message });
  }
});

/* ==========================
       MODIFIER PROFIL
========================== */
router.put("/users/:id", async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.mot_de_passe && updateData.mot_de_passe.trim() !== "") {
      updateData.mot_de_passe = await bcrypt.hash(updateData.mot_de_passe, 10);
    } else {
      delete updateData.mot_de_passe;
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    res.json({ message: "Profil mis à jour ✅", user });

  } catch (err) {
    res.status(500).json({ message: "Erreur mise à jour", error: err.message });
  }
});

/* ==========================
     MODIFIER MOT DE PASSE
     ROUTE PROTÉGÉE
========================== */
router.put("/change-password", authMiddleware, changePassword);

/* ==========================
     SUPPRESSION PROFIL
========================== */
router.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user)
      return res.status(404).json({ message: "Utilisateur non trouvé" });

    res.json({ message: "Compte supprimé ❌" });

  } catch (err) {
    res.status(500).json({ message: "Erreur suppression", error: err.message });
  }
});

/* ==========================
       LISTE UTILISATEURS
========================== */
router.get("/all-users", async (req, res) => {
  try {
    const users = await User.find().select("-mot_de_passe");
    res.json(users);

  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

module.exports = router;
