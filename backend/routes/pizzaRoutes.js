const express = require("express");
const router = express.Router();
const authAdmin = require("../middleware/authAdmin");
const Pizza = require("../models/Pizza");

// ➤ Ajouter une pizza (admin)
router.post("/admin/pizzas", authAdmin, async (req, res) => {
  try {
    const { nom, tailles, ingredients, image } = req.body;

    const pizza = new Pizza({ nom, tailles, ingredients, image });
    await pizza.save();

    res.status(201).json(pizza);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", err });
  }
});

// ➤ Récupérer toutes les pizzas
router.get("/pizzas", async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ➤ Modifier une pizza
router.put("/admin/pizzas/:id", authAdmin, async (req, res) => {
  try {
    const updated = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ➤ Supprimer une pizza
router.delete("/admin/pizzas/:id", authAdmin, async (req, res) => {
  try {
    await Pizza.findByIdAndDelete(req.params.id);
    res.json({ message: "Pizza supprimée" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
