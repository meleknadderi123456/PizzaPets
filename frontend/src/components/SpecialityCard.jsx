import React from "react";

export default function SpecialityCard({ img, title, desc, price }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="price-order">
        <span className="price">{price}</span>
        <button className="order-btn">Commander</button>
      </div>
    </div>
  );
} 