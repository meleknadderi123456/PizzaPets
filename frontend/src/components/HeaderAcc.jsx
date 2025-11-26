import React from "react";
import { useNavigate } from "react-router-dom";

export default function HeaderAcc({ scrollToSection }) {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="logo">
        Pizza pete's<span className="dot">.</span>
      </div>

      <nav className="nav-links">
        <button onClick={() => scrollToSection("accueil")}>Accueil</button>
        <button onClick={() => scrollToSection("specialite")}>Spécialités</button>
        <button onClick={() => scrollToSection("apropos")}>À propos</button>
        <button onClick={() => navigate("/menu")}>Menu</button>
        <button onClick={() => scrollToSection("avis")}>Avis</button>
      </nav>

      <button
        className="signup-btn"
        onClick={() => navigate("/utilisateur-admin")}
      >
        Se connecter
      </button>
    </header>
  );
}
