// backend/models/Admin.js
const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  mot_de_passe: { type: String, required: true },
});

module.exports = mongoose.model("Admin", AdminSchema);