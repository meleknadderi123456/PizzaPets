const mongoose = require("mongoose");

const PanierItemSchema = new mongoose.Schema({
  name: { type: String, required: true },      // pizza, boisson, frite...
  size: { type: String, default: "" },         // mini / moyenne / etc (optional)
  price: { type: Number, required: true },     // prix unitaire
  quantity: { type: Number, required: true },  // quantité
});

const CommandeSchema = new mongoose.Schema({
  // Infos client
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  telephone: { type: String, required: true },

  // Adresse seulement si livraison
  adresse: { type: String, default: "" },

  // Mode de livraison
  modeLivraison: {
    type: String,
    enum: ["livraison", "emporter"],
    required: true,
    default: "livraison",
  },

  // Panier complet
  panier: [PanierItemSchema],

  // Total
  total: { type: Number, required: true },

  // Date commande
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Commande", CommandeSchema);
