const mongoose = require("mongoose");

const PizzaSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  tailles: { type: Map, of: Number, required: true }, // Mini, Moyenne, Familiale
  ingredients: { type: [String], required: true },
  image: { type: String },
});

module.exports = mongoose.model("Pizza", PizzaSchema);
