import React from "react";

export default function FooterAcc() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h3>Pizza pete's</h3>
          <p>La passion de la pizza depuis 2005. Goûtez à nos recettes maison !</p>
        </div>

        <div className="footer-col">
          <h4>Liens</h4>
          <ul>
            <li>Spécialités</li>
            <li>À propos</li>
            <li>Menu</li>
            <li>Avis</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Menu</h4>
          <ul>
            <li>Pizzas</li>
            <li>Boissons</li>
            <li>Desserts</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>CheesyBites@gmail.com</li>
            <li>+216 95 824 896</li>
            <li>Réseaux sociaux</li>
          </ul>
        </div>
      </div>

      <p className="copyright">
        © 2025 Développé par <span className="highlight">les champions du code</span> | Tous droits réservés
      </p>
    </footer>
  );
}