//server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Import des routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authMiddleware = require("./routes/authMiddleware")
const app = express();

/* =========================================
   Vérification variables d'environnement
========================================= */
if (!process.env.JWT_SECRET) {
  console.error("❌ ERREUR : JWT_SECRET est manquant dans votre fichier .env");
  process.exit(1);
}

/* =========================================
   Middlewares globaux
========================================= */
app.use(cors({
  origin: "*",           // tu peux remplacer par ton domaine : http://localhost:3000
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type, Authorization"
}));

app.use(express.json()); // remplace body-parser.json()

/* =========================================
     Connexion Base de données
========================================= */
connectDB();

/* =========================================
            Routes API
========================================= */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authMiddleware);

/* =========================================
         Route test serveur
========================================= */
app.get("/", (req, res) => {
  res.send("🚀 API en fonctionnement !");
});

/* =========================================
       Gestion d’erreurs inconnues
========================================= */
app.use((err, req, res, next) => {
  console.error("💥 ERREUR SERVEUR :", err);
  res.status(500).json({ message: "Erreur serveur interne" });
});

/* =========================================
       Lancement du serveur
========================================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Serveur API démarré sur http://localhost:${PORT}`);
});
