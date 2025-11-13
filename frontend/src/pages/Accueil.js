import React from "react";
import Hero from "../components/HeroAcc";
import Specialities from "../components/Specialities";
import Header from "../components/HeaderAcc"; // Si vous souhaitez inclure le Header
import Footer from "../components/FooterAcc"; // Si vous souhaitez inclure le Footer

export default function Accueil() {
  // Fonction pour faire défiler vers une section spécifique
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header scrollToSection={scrollToSection} />
      <Hero />
      <Specialities />
      {/* Ajoutez d'autres sections si nécessaire */}
      <Footer />
    </>
  );
}