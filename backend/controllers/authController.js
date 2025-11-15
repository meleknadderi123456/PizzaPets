const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==============================
//  INSCRIPTION
// ==============================
exports.register = async (req, res) => {
  try {
    const { nom, email, mot_de_passe } = req.body;

    // Vérifier si utilisateur existe
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    const newUser = new User({
      nom,
      email,
      mot_de_passe: hashedPassword,
    });

    await newUser.save();

    res.json({ message: "Utilisateur créé avec succès" });

  } catch (err) {
    console.error(err);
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
        email: user.email,
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de la connexion" });
  }
};


// ==============================
//  PROFIL (ROUTE SÉCURISÉE)
// ==============================
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-mot_de_passe");
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    res.json(user);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// ==============================
//  CHANGER MOT DE PASSE
// ==============================
exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id; // récupéré depuis le token
    const { ancien_mot_de_passe, nouveau_mot_de_passe } = req.body;

    // Trouver user
    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    // Vérifier ancien mot de passe
    const isMatch = await bcrypt.compare(ancien_mot_de_passe, user.mot_de_passe);
    if (!isMatch)
      return res.status(400).json({ message: "Ancien mot de passe incorrect" });

    // Hash du nouveau mot de passe
    const hashed = await bcrypt.hash(nouveau_mot_de_passe, 10);

    user.mot_de_passe = hashed;
    await user.save();

    res.json({ message: "Mot de passe modifié avec succès" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors du changement de mot de passe" });
  }
};