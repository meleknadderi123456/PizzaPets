const express = require('express');
const router = express.Router();
const authAdmin = require('../middleware/authAdmin'); // pour sécuriser l'ajout

// Simuler une "base de données" en mémoire
let pizzas = [];

// Ajouter une pizza
router.post('/admin/pizzas', authAdmin, (req, res) => {
  const { nom, tailles, ingredients, image } = req.body;

  if (!nom || !tailles || !ingredients) {
    return res.status(400).json({ message: 'Données manquantes' });
  }

  const newPizza = {
    _id: Date.now().toString(),
    nom,
    tailles,
    ingredients,
    image
  };

  pizzas.push(newPizza);

  res.status(201).json(newPizza);
});

// Récupérer toutes les pizzas
router.get('/pizzas', (req, res) => {
  res.json(pizzas);
});

module.exports = router;
