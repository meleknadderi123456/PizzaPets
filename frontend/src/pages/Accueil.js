import React from "react";
import Hero from "../components/HeroAcc";
import Specialities from "../components/Specialities";
import Header from "../components/HeaderAcc";
import Footer from "../components/FooterAcc";

export default function Accueil() {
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
      <Footer />
    </>
  );
}
