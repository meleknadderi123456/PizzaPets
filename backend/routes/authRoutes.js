const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const { changePassword } = require("../controllers/authController");

const router = express.Router();

// Liste tous les utilisateurs
router.get("/all-users", async (req, res) => {
  try {
    const users = await User.find().select("-mot_de_passe");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// Modifier un utilisateur (admin)
router.put("/update-user/:id", async (req, res) => {
  try {
    const { nom, prenom, email, adresse, telephone } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

    user.nom = nom;
    user.prenom = prenom;
    user.email = email;
    user.adresse = adresse;
    user.telephone = telephone;

    await user.save();

    res.json({ message: "Utilisateur modifié", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});


// Supprimer un utilisateur (admin)
router.delete("/delete-user/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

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

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({ message: "Connexion réussie ✅", token, user });
  } catch (err) {
    res.status(500).json({ message: "Erreur de connexion", error: err.message });
  }
});

/* ==========================
     PROFIL UTILISATEUR
========================== */
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-mot_de_passe");
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

/* ==========================
    UPDATE PROFIL SÉCURISÉ
========================== */
router.put("/update-profile", authMiddleware, async (req, res) => {
  try {
    const { nom, prenom, email, adresse, telephone, oldPassword, newPassword } =
      req.body;

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

    // 🔐 Vérification mot de passe si changement
    if (newPassword) {
      if (!oldPassword)
        return res.status(400).json({ message: "Ancien mot de passe requis" });

      const isMatch = await bcrypt.compare(oldPassword, user.mot_de_passe);
      if (!isMatch)
        return res.status(401).json({ message: "Ancien mot de passe incorrect" });

      user.mot_de_passe = await bcrypt.hash(newPassword, 10);
    }

    if (nom) user.nom = nom;
    if (prenom) user.prenom = prenom;
    if (email) user.email = email;
    if (adresse) user.adresse = adresse;
    if (telephone) user.telephone = telephone;

    await user.save();

    res.json({ message: "Profil mis à jour avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur mise à jour", error: err.message });
  }
});

/* ==========================
     MODIFIER MOT DE PASSE
========================== */
router.put("/change-password", authMiddleware, changePassword);

/* ==========================
       SUPPRESSION
========================== */
router.delete("/delete-account", authMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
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
