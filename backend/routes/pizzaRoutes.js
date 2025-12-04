const express = require('express');
const router = express.Router();
const authAdmin = require('../middleware/authAdmin'); // sécurisation admin

// "Base de données" en mémoire
let pizzas = [];

// ➤ Ajouter une pizza (adapté à ton Menu.jsx)
router.post('/admin/pizzas', authAdmin, (req, res) => {
  const { nom, description, prix, image } = req.body;

  // Vérification des champs obligatoires
  if (!nom || !description || !prix) {
    return res.status(400).json({ message: "Données manquantes" });
  }

  const newPizza = {
    _id: Date.now().toString(),
    nom,
    description,
    prix,
    image: image || "" // image facultative
  };

  pizzas.push(newPizza);

  res.status(201).json(newPizza);
});

// ➤ Récupérer toutes les pizzas
router.get('/pizzas', (req, res) => {
  res.json(pizzas);
});

module.exports = router;
