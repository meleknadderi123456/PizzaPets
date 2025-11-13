import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function LoginChoice() {
  return (
    <div className="B">
      <section className="login-section">
        <div className="choice-container">
          <div className="choice-header">
            <h2 className="choice-title">Choisissez votre espace</h2>
            <p className="choice-subtitle">Sélectionnez votre type de connexion</p>
          </div>

          <div className="choice-options">
            {/* Option Utilisateur */}
            <Link to="/login" className="choice-card">
              <div className="choice-icon">👤</div>
              <div className="choice-content">
                <h3 className="choice-card-title">Espace Utilisateur</h3>
                <p className="choice-card-desc">
                  Accédez à votre compte personnel pour gérer votre profil et vos activités
                </p>
              </div>
              <div className="choice-arrow">→</div>
            </Link>

            {/* Option Administrateur */}
            <Link to="/admin-login" className="choice-card">
              <div className="choice-icon">⚙️</div>
              <div className="choice-content">
                <h3 className="choice-card-title">Espace Administrateur</h3>
                <p className="choice-card-desc">
                  Accédez au panel d'administration pour gérer la plateforme
                </p>
              </div>
              <div className="choice-arrow">→</div>
            </Link>
          </div>

          <div className="choice-footer">
            <p className="choice-text">
              Nouveau sur la plateforme ?{" "}
              <Link to="/register" className="choice-link">
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}