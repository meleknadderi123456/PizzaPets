import React from "react";
import SpecialityCard from "./SpecialityCard";

export default function Specialities() {
  const specialities = [
    {
      img: "/assets/pizza2.png",
      title: "Margherita Classique",
      desc: "Un goût simple mais irrésistible, avec de la mozzarella fondante et du basilic frais.",
      price: "16,99 €"
    },
    {
      img: "/assets/pizza3.png",
      title: "Délice au Pesto",
      desc: "Un mélange savoureux de sauce au pesto, fromage et tomates cerises.",
      price: "18,99 €"
    },
    {
      img: "/assets/pizza4.png",
      title: "Hawaïenne Gourmande",
      desc: "Le parfait équilibre entre le sucré et le salé avec ananas et jambon.",
      price: "14,99 €"
    },
  ];

  return (
    <section id="specialite" className="speciality">
      <h2 className="section-title">Nos <span>Spécialités</span></h2>
      <div className="card-container">
        {specialities.map((item, index) => (
          <SpecialityCard
            key={index}
            img={item.img}
            title={item.title}
            desc={item.desc}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}