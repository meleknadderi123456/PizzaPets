require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const reclamationRoutes = require("./routes/reclamationRoutes");
const pizzasRoutes = require("./routes/pizzaRoutes");
const commandeRoutes = require("./routes/commandeRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion MongoDB
connectDB();

// Routes API
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reclamations", reclamationRoutes);
app.use("/api", pizzasRoutes);
app.use("/api/commandes", commandeRoutes);

// Test serveur
app.get("/", (req, res) => {
  res.send("API en fonctionnement !");
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error("Erreur serveur :", err);
  res.status(500).json({ error: "Erreur serveur interne" });
});

// Lancement serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Serveur démarré sur http://localhost:${PORT}`)
);
