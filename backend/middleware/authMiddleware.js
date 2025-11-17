const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  let token = null;

  // Récupération du token dans l'en-tête
  if (req.headers.authorization) {
    const parts = req.headers.authorization.split(" ");
    if (parts[0].toLowerCase() === "bearer" && parts[1]) {
      token = parts[1];
    }
  }

  // Possibilité alternative : header "token"
  if (!token && req.headers.token) {
    token = req.headers.token;
  }

  // Si aucun token trouvé
  if (!token) {
    return res.status(401).json({ message: "Accès refusé : token non fourni" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // on injecte l'utilisateur dans la requête
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expirée, veuillez vous reconnecter" });
    }
    return res.status(400).json({ message: "Token invalide" });
  }
  const updateUser = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/auth/update-user/${editUser}`,
      formData,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setEditUser(null);
    fetchUsers();
  } catch (error) {
    console.error("Erreur:", error.response?.data || error);
  }
};

};
