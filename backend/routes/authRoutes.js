const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// ---------------------- INSCRIPTION ----------------------
router.post("/register", async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe, adresse, telephone } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email déjà utilisé" });

    // Hash du mot de passe
    const hashed = await bcrypt.hash(mot_de_passe, 10);

    // Création du nouvel utilisateur
    const newUser = new User({ nom, prenom, email, mot_de_passe: hashed, adresse, telephone });
    await newUser.save();

    res.json({ message: "Inscription réussie ✅", user: newUser });
  } catch (err) {
    console.error("Erreur inscription:", err.message);
    res.status(500).json({ message: "Erreur d’inscription", error: err.message });
  }
});

// ---------------------- CONNEXION ----------------------
router.post("/login", async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Utilisateur introuvable" });

    const valid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!valid) return res.status(400).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign({ id: user._id }, "secretKey");
    res.json({ message: "Connexion réussie ✅", token, user });
  } catch (err) {
    console.error("Erreur login:", err.message);
    res.status(500).json({ message: "Erreur de connexion", error: err.message });
  }
});

// ---------------------- MODIFICATION PROFIL ----------------------
router.put("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json({ message: "Profil mis à jour ✅", user });
  } catch (err) {
    console.error("Erreur mise à jour:", err.message);
    res.status(500).json({ message: "Erreur de mise à jour", error: err.message });
  }
});
/// ---------------------- SUPPRESSION PROFIL ----------------------
router.delete("/users/:id", async (req, res) => {
  try {
    console.log("Requête DELETE reçue pour ID :", req.params.id);

    if (!req.params.id) {
      console.log("ID non défini !");
      return res.status(400).json({ message: "ID manquant" });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      console.log("Utilisateur non trouvé pour l'ID :", req.params.id);
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    console.log("Utilisateur supprimé avec succès :", req.params.id);
    res.json({ message: "Compte supprimé ❌" });

  } catch (err) {
    console.error("Erreur suppression :", err);
    res.status(500).json({ message: "Erreur de suppression", error: err.message });
  }
});

// LISTER TOUS LES UTILISATEURS 
router.get("/all-users", async (req, res) => {
  try {
    const users = await User.find().select("-mot_de_passe"); // on enlève les mots de passe
    res.json(users);
  } catch (err) {
    console.error("Erreur récupération utilisateurs:", err.message);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

module.exports = router;