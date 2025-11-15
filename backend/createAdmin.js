// createAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./models/Admin"); 

async function createAdmin() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/pizzapetes");

    const email = "MalekAdmin@pizzapets.com";
    const password = "Malek808022";

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({
      email,
      mot_de_passe: hashedPassword,
      nom: "",
      prenom: "",
      address: "",
      telephone: "",
    });

    await admin.save();
    console.log("Administrateur créé avec succès !");
    process.exit();
  } catch (err) {
    console.error("Erreur :", err);
    process.exit(1);
  }
}

createAdmin();
