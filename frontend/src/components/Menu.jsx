import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Menu.css";
import MenuCard from "./MenuCard";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const [cart, setCart] = useState([]);
  const [pizzas, setPizzas] = useState([]);
  const [selectedTaille, setSelectedTaille] = useState("mini");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const navigate = useNavigate();

  // Charger pizzas depuis la base
  useEffect(() => {
    const loadPizzas = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/pizzas");
        setPizzas(res.data);
      } catch (e) {
        console.error("Erreur chargement menu:", e);
      }
    };
    loadPizzas();
  }, []);

  // Gestion panier
  const addToCart = (item) => {
    const index = cart.findIndex(
      (cartItem) =>
        cartItem.name === item.name &&
        (cartItem.size || "") === (item.size || "")
    );
    if (index !== -1) {
      const updated = [...cart];
      updated[index].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const increaseQuantity = (i) => {
    const updated = [...cart];
    updated[i].quantity += 1;
    setCart(updated);
  };

  const decreaseQuantity = (i) => {
    const updated = [...cart];
    if (updated[i].quantity > 1) updated[i].quantity -= 1;
    else updated.splice(i, 1);
    setCart(updated);
  };

  const removeItem = (i) => {
    const updated = [...cart];
    updated.splice(i, 1);
    setCart(updated);
  };

  // Pizza personnalisée
  const taillePrix = { mini: 2.5, moyenne: 4, familiale: 6 };
  const ingredientsList = [
    { name: "Fromage", price: 2 },
    { name: "Thon", price: 3 },
    { name: "Champignons", price: 2 },
    { name: "Crevettes", price: 4 },
    { name: "Olives", price: 1 },
    { name: "Poivrons", price: 1.5 },
    { name: "Jambon", price: 3 },
  ];

  const toggleIngredient = (ing) => {
    if (selectedIngredients.some((i) => i.name === ing.name)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i.name !== ing.name));
    } else {
      setSelectedIngredients([...selectedIngredients, ing]);
    }
  };

  const totalIngredients = selectedIngredients.reduce((s, i) => s + i.price, 0);
  const totalCustom = taillePrix[selectedTaille] + totalIngredients;

  // Boissons et suppléments
  const drinks = [
    { name: "Coca-Cola", price: 2 },
    { name: "Boga-cidre", price: 2 },
    { name: "Appla", price: 2 },
    { name: "Eau", price: 1 },
  ];
  const fries = [
    { name: "Frites", price: 3 },
    { name: "Sauce supplémentaire", price: 1 },
  ];

  return (
    <section id="menu" className="speciality">

      {/* BOUTON RETOUR */}
      <button
        className="btn-back"
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 12px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "5px",
          border: "1px solid #ccc",
          backgroundColor: "#f0f0f0",
        }}
      >
        ← Retour
      </button>

      <h2 className="section-title">Nos <span>Menu</span></h2>

      {/* PANIER */}
      <div className="cart-sidebar">
        <h2>🛒 Panier</h2>
        {cart.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            <ul>
              {cart.map((item, i) => (
                <li key={i}>
                  {item.name} {item.size ? `- ${item.size}` : ""} : {(item.price * item.quantity).toFixed(2)} dt
                  <span style={{ margin: "0 10px" }}>x {item.quantity}</span>
                  <div className="cart-btns">
                    <button onClick={() => increaseQuantity(i)}>+</button>
                    <button onClick={() => decreaseQuantity(i)}>-</button>
                    <button className="remove-btn" onClick={() => removeItem(i)}>Supprimer</button>
                  </div>
                </li>
              ))}
            </ul>

            {/* BOUTON PASSER LA COMMANDE */}
            <button
              className="order-now-btn"
              onClick={() => navigate("/Pass_commande", { state: { cart } })}
            >
              Passer la commande
            </button>
          </>
        )}
      </div>

      {/* PIZZAS DE LA BASE DE DONNÉES */}
      <h3 className="custom-title">🍕 Pizzas Spéciales</h3>
      <div className="card-container">
        {pizzas.map((p) => (
          <MenuCard
            key={p._id}
            img={p.image}
            title={p.nom}
            desc={p.ingredients.join(", ")}
            sizes={Object.entries(p.tailles).map(([label, price]) => ({ label, price }))}
            onAddToCart={(size) =>
              addToCart({ name: p.nom, size: size.label, price: size.price })
            }
          />
        ))}
      </div>

      {/* BOISSONS */}
      <h3 className="custom-title">🥤 Boissons</h3>
      <div className="card-container">
        {drinks.map((item, index) => (
          <div key={index} className="card drinks-fries">
            <h3>{item.name}</h3>
            <p>{item.price} dt</p>
            <button className="order-btn" onClick={() => addToCart(item)}>
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      {/* SUPPLÉMENTS */}
      <h3 className="custom-title">🍟 Suppléments</h3>
      <div className="card-container">
        {fries.map((item, index) => (
          <div key={index} className="card drinks-fries">
            <h3>{item.name}</h3>
            <p>{item.price} dt</p>
            <button className="order-btn" onClick={() => addToCart(item)}>
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      {/* PIZZA PERSONNALISÉE */}
      <div className="custom-pizza">
        <h2 className="custom-title">🍕 Pizza Personnalisée</h2>
        <img
          src="/picture/pizza-personnalisee.jpg"
          alt="Pizza Personnalisée"
          style={{ width: "250px", height: "150px", objectFit: "cover", borderRadius: "10px", marginBottom: "15px" }}
        />

        <h3>📏 Choisir une taille</h3>
        <div className="taille-options">
          {Object.keys(taillePrix).map((key) => (
            <label key={key} className="taille-item">
              <input
                type="radio"
                name="taille"
                value={key}
                checked={selectedTaille === key}
                onChange={() => setSelectedTaille(key)}
              />
              {key.toUpperCase()} — {taillePrix[key]} dt
            </label>
          ))}
        </div>

        <h3>🧀 Choisir les ingrédients</h3>
        <div className="ingredients-options">
          {ingredientsList.map((ing, i) => (
            <label key={i} className="ingredient-item">
              <input
                type="checkbox"
                checked={selectedIngredients.some((x) => x.name === ing.name)}
                onChange={() => toggleIngredient(ing)}
              />
              {ing.name} (+{ing.price} dt)
            </label>
          ))}
        </div>

        <h3 className="total-price">💰 Prix total : <span>{totalCustom.toFixed(2)} dt</span></h3>

        <button
          className="order-btn"
          onClick={() =>
            addToCart({ name: "Pizza personnalisée", size: selectedTaille, price: totalCustom })
          }
        >
          Ajouter au panier
        </button>
      </div>
    </section>
  );
}
