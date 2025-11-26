import React from "react";
import './Specialities.css';

export default function Specialities() {
  const pizzas = [
    { 
      name: "Pizza Marguerita", 
      description: "Sauce tomate, mozzarella, olives",
      img: "/picture/pizza margherita.jpeg"
    },
    { 
      name: "Pizza Thon", 
      description: "Sauce tomate, thon, olives noires",
      img: "/picture/pizza thon.webp"
    },
    { 
      name: "Pizza Fruits de mer", 
      description: "Crevettes, calmars, fromage",
      img: "/picture/Pizza-Fruit-de-Mer.png"
    }
  ];

  return (
    <div id="specialite" style={{ padding: "25px", textAlign: "center", color: "black" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>
        🍕 Nos Spécialités
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "15px" }}>
        {pizzas.map((p, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ddd",
              width: "200px",
              padding: "15px",
              borderRadius: "10px",
              background: "#fff",
              textAlign: "center"
            }}
          >
            <img 
              src={p.img} 
              alt={p.name} 
              style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
            />
            <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>{p.name}</h2>
            <p style={{ fontSize: "14px", margin: "5px 0" }}>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
