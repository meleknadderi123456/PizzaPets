import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Menu.css";
import MenuCard from "./MenuCard";
import { useNavigate } from "react-router-dom";

export default function Menu({ customNavigate }) {
  const [cart, setCart] = useState([]);
  const [pizzas, setPizzas] = useState([]);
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

  // Ajouter au panier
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

  // Pizzas fixes
  const specialities = [
    {
      img: "/picture/pizza-thon.webp",
      title: "Pizza Thon",
      desc: "Sauce tomate, mozzarella, thon et olives.",
      sizes: [
        { label: "Mini", price: 6 },
        { label: "Moyenne", price: 9 },
        { label: "Familiale", price: 12 },
      ],
    },
    {
      img: "/picture/pizza-margherita.jpeg",
      title: "Pizza Margherita",
      desc: "Mozzarella fondante, sauce tomate et basilic frais.",
      sizes: [
        { label: "Mini", price: 5 },
        { label: "Moyenne", price: 8 },
        { label: "Familiale", price: 10 },
      ],
    },
  ];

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

  const [selectedTaille, setSelectedTaille] = useState("mini");
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const toggleIngredient = (ing) => {
    if (selectedIngredients.some((i) => i.name === ing.name)) {
      setSelectedIngredients(
        selectedIngredients.filter((i) => i.name !== ing.name)
      );
    } else {
      setSelectedIngredients([...selectedIngredients, ing]);
    }
  };

  const totalIngredients = selectedIngredients.reduce((s, i) => s + i.price, 0);
  const total = taillePrix[selectedTaille] + totalIngredients;

  // Boissons & Suppléments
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
      <h2 className="section-title">
        Nos <span>Menu</span>
      </h2>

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
                  {item.name} {item.size ? `- ${item.size}` : ""} :{" "}
                  {(item.price * item.quantity).toFixed(2)} dt
                  <span style={{ margin: "0 10px" }}>x {item.quantity}</span>
                  <div className="cart-btns">
                    <button onClick={() => increaseQuantity(i)}>+</button>
                    <button onClick={() => decreaseQuantity(i)}>-</button>
                    <button className="remove-btn" onClick={() => removeItem(i)}>
                      Supprimer
                    </button>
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
      <h3 className="custom-title">🍕 Pizzas Spéciales </h3>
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

      {/* PIZZAS FIXES */}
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
              addToCart({ name: item.title, size: size.label, price: size.price })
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
            addToCart({ name: "Pizza personnalisée", size: selectedTaille, price: total })
          }
        >
          Ajouter au panier
        </button>
      </div>
    </section>
  );
}
