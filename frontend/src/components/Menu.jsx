import React, { useState, useEffect } from "react";
import "./Menu.css";
import MenuCard from "./MenuCard";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // 🔥 NOUVEAU : pizzas dynamiques depuis le backend
  const [dynamicPizzas, setDynamicPizzas] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/pizzas")
      .then((res) => setDynamicPizzas(res.data))
      .catch((err) => console.error("Erreur chargement pizzas:", err));
  }, []);

  const addToCart = (item) => {
    const index = cart.findIndex(
      (cartItem) =>
        cartItem.name === item.name && cartItem.size === item.size
    );

    if (index !== -1) {
      const newCart = [...cart];
      newCart[index].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const increaseQuantity = (index) => {
    const newCart = [...cart];
    newCart[index].quantity += 1;
    setCart(newCart);
  };

  const decreaseQuantity = (index) => {
    const newCart = [...cart];
    if (newCart[index].quantity > 1) {
      newCart[index].quantity -= 1;
    } else {
      newCart.splice(index, 1);
    }
    setCart(newCart);
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // ------------------ Pizzas FIXES -------------------
  const specialities = [
    {
      img: "/picture/pizza thon.webp",
      title: "Pizza Thon",
      desc: "Sauce tomate, mozzarella, thon et olives.",
      sizes: [
        { label: "Mini", price: 6 },
        { label: "Moyenne", price: 9 },
        { label: "Familiale", price: 12 },
      ],
    },
    {
      img: "/picture/pizza margherita.jpeg",
      title: "Pizza Margherita",
      desc: "Mozzarella fondante, sauce tomate et basilic frais.",
      sizes: [
        { label: "Mini", price: 5 },
        { label: "Moyenne", price: 8 },
        { label: "Familiale", price: 10 },
      ],
    },
    {
      img: "/picture/Pizza-Fruit-de-Mer.png",
      title: "Pizza Fruits de Mer",
      desc: "Mélange de crevettes, calamars et fromage.",
      sizes: [
        { label: "Mini", price: 9 },
        { label: "Moyenne", price: 10 },
        { label: "Familiale", price: 20 },
      ],
    },
  ];

  // ------------------ Pizza personnalisée -------------------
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

  const [selectedTaille, setSelectedTaille] = useState("mini");
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const toggleIngredient = (ingredient) => {
    const exists = selectedIngredients.find((i) => i.name === ingredient.name);
    if (exists) {
      setSelectedIngredients(selectedIngredients.filter((i) => i.name !== ingredient.name));
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const totalIngredients = selectedIngredients.reduce((sum, i) => sum + i.price, 0);
  const total = taillePrix[selectedTaille] + totalIngredients;

  // ------------------ Boissons -------------------
  const drinks = [
    { name: "Coca-Cola", price: 2 },
    { name: "Boga-cidre", price: 2 },
    { name: "Appla", price: 2 },
    { name: "Eau", price: 1 },
  ];

  // ------------------ Frites / Suppléments -------------------
  const fries = [
    { name: "Frites", price: 3 },
    { name: "Sauce supplémentaire", price: 1 },
  ];

  return (
    <section id="menu" className="speciality">
      <h2 className="section-title">
        Nos <span>Menu</span>
      </h2>

      {/* 🔥 PANIER */}
      <div className="cart-sidebar">
        <h2>🛒 Panier</h2>

        {cart.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} {item.size ? `- ${item.size}` : ""} :
                  {(item.price * item.quantity).toFixed(2)} dt
                  <span style={{ margin: "0 10px" }}>x {item.quantity}</span>

                  <div className="cart-btns">
                    <button onClick={() => increaseQuantity(index)}>+</button>
                    <button onClick={() => decreaseQuantity(index)}>-</button>
                    <button className="remove-btn" onClick={() => removeItem(index)}>
                      Supprimer
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <button className="order-now-btn" onClick={() => navigate("/Profile")}>
              Passer la commande
            </button>
          </>
        )}
      </div>

      {/* ------------------ PIZZAS DE L’ADMIN ------------------ */}
      <h3 className="custom-title">🔥 Pizzas du Chef</h3>
      <div className="card-container">
        {dynamicPizzas.map((pizza, index) => (
          <MenuCard
            key={index}
            img={pizza.image}
            title={pizza.nom}
            desc={pizza.ingredients.join(", ")}
            sizes={Object.keys(pizza.tailles || {}).map((taille) => ({
              label: taille,
              price: pizza.tailles[taille],
            }))}
            onAddToCart={(size) =>
              addToCart({
                name: pizza.nom,
                size: size.label,
                price: size.price,
              })
            }
          />
        ))}
      </div>

      {/* ------------------ Pizzas fixes ------------------ */}
      <h3 className="custom-title">🍕 Nos Pizzas Classiques</h3>
      <div className="card-container">
        {specialities.map((item, index) => (
          <MenuCard
            key={index}
            img={item.img}
            title={item.title}
            desc={item.desc}
            sizes={item.sizes}
            onAddToCart={(size) =>
              addToCart({
                name: item.title,
                size: size.label,
                price: size.price,
              })
            }
          />
        ))}
      </div>

      {/* ------------------ Boissons ------------------ */}
      <h3 className="custom-title">🥤 Boissons</h3>
      <div className="card-container">
        {drinks.map((item, index) => (
          <div key={index} className="card drinks-fries">
            <h3>{item.name}</h3>
            <p>{item.price} dt</p>
            <button className="order-btn" onClick={() => addToCart({ ...item, quantity: 1 })}>
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      {/* ------------------ Frites/Suppléments ------------------ */}
      <h3 className="custom-title">🍟 Suppléments</h3>
      <div className="card-container">
        {fries.map((item, index) => (
          <div key={index} className="card drinks-fries">
            <h3>{item.name}</h3>
            <p>{item.price} dt</p>
            <button className="order-btn" onClick={() => addToCart({ ...item, quantity: 1 })}>
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      {/* ------------------ Pizza personnalisée ------------------ */}
      <div className="custom-pizza">
        <h2 className="custom-title">🍕 Pizza Personnalisée</h2>

        <img
          src="/picture/pizza-personnalisee.jpg"
          alt="Pizza Personnalisée"
          style={{
            width: "250px",
            height: "150px",
            objectFit: "cover",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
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

        <h3 className="total-price">
          💰 Prix total : <span>{total.toFixed(2)} dt</span>
        </h3>

        <button
          className="order-btn"
          onClick={() =>
            addToCart({
              name: "Pizza personnalisée",
              size: selectedTaille,
              price: total,
              quantity: 1,
            })
          }
        >
          Ajouter au panier
        </button>
      </div>
    </section>
  );
}
