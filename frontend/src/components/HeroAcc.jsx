import React from "react";

export default function HeroAcc() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-content">
        <h1>
          Des <span className="highlight">Pizzas Authentiques</span><br />
          aux Saveurs Inoubliables
        </h1>
        <p>
          Découvrez nos pizzas préparées avec amour et des ingrédients de qualité.
          Goûtez à la différence CheesyBites !
        </p>
        <button className="readmore-btn">En savoir plus</button>
      </div>

      <div className="hero-image">
        <img src="/picture/pizza1.png" alt="Pizza" />
      </div>
    </section>
  );
}