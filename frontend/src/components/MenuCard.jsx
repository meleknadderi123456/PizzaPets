//MenuCard.jsx
import React, { useState } from "react";
import "./Menu.css";

export default function MenuCard({ img, title, desc, sizes, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(sizes[0].label);

  return (
    <div className="card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>

      {/* Choix des tailles */}
      <div className="taille-options">
        {sizes.map((s, i) => (
          <label key={i} className="taille-item">
            <input
              type="radio"
              name={title}
              value={s.label}
              checked={selectedSize === s.label}
              onChange={() => setSelectedSize(s.label)}
            />
            {s.label.toUpperCase()} — {s.price} dt
          </label>
        ))}
      </div>

      <div className="price-order">
        <span className="price">
          {sizes.find((s) => s.label === selectedSize).price} dt
        </span>
        {/* Bouton pour ajouter au panier */}
        <button
          className="order-btn"
          onClick={() => onAddToCart(sizes.find((s) => s.label === selectedSize))}
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
