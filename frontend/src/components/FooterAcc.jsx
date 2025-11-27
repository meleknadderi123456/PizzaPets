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
          <h4>Contact</h4>
          <ul>
            <li>PizzaPets@gmail.com</li>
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