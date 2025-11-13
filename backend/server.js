require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");

// Import des routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const app = express();

// --- Middlewares ---
app.use(cors());
app.use(bodyParser.json());

// --- Connexion à la base de données ---
connectDB();

// --- Routes utilisateurs (authentification) ---
app.use("/api/auth", authRoutes);

// --- Routes administrateur ---
app.use("/api/admin", adminRoutes);

// --- Route test serveur ---
app.get("/", (req, res) => {
  res.send("✅ Serveur en marche");
});

// --- Lancer le serveur ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Serveur démarré sur le port ${PORT}`));
