const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==============================
//  INSCRIPTION
// ==============================
exports.register = async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe, adresse, telephone } = req.body;

    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    const newUser = new User({
      nom,
      prenom,
      email,
      mot_de_passe: hashedPassword,
      adresse,
      telephone,
    });

    await newUser.save();
    res.json({ message: "Utilisateur créé avec succès" });

  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'inscription" });
  }
};


// ==============================
//  LOGIN
// ==============================
exports.login = async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });

    const isMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!isMatch)
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Connexion réussie",
      token,
      user: {
        id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
      }
    });

  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la connexion" });
  }
};


// ==============================
//  PROFIL (ROUTE SÉCURISÉE)
// ==============================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-mot_de_passe");
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// ==============================
//  MODIFIER PROFIL (sans mot de passe)
// ==============================
exports.updateProfile = async (req, res) => {
  try {
    const { nom, prenom, email, adresse, telephone } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { nom, prenom, email, adresse, telephone },
      { new: true }
    ).select("-mot_de_passe");

    res.json({ message: "Profil mis à jour avec succès", user });

  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour du profil" });
  }
};


// ==============================
//  CHANGER MOT DE PASSE
// ==============================
exports.changePassword = async (req, res) => {
  try {
    const { ancien_mot_de_passe, nouveau_mot_de_passe } = req.body;

    const user = await User.findById(req.user.id);
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    const isMatch = await bcrypt.compare(ancien_mot_de_passe, user.mot_de_passe);
    if (!isMatch)
      return res.status(400).json({ message: "Ancien mot de passe incorrect" });

    if (nouveau_mot_de_passe.length < 8)
      return res.status(400).json({ message: "Le mot de passe doit contenir au moins 8 caractères" });

    user.mot_de_passe = await bcrypt.hash(nouveau_mot_de_passe, 10);
    await user.save();

    res.json({ message: "Mot de passe modifié avec succès" });

  } catch (err) {
    res.status(500).json({ message: "Erreur lors du changement de mot de passe" });
  }
};
