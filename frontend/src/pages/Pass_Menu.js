import React from "react";
import Menu from "./Menu";
import { useNavigate } from "react-router-dom";

export default function Pass_Menu() {
  const navigate = useNavigate();

  // Ici on va surcharger le comportement du Menu en lui passant une "prop"
  // qui redéfinit le navigate pour le bouton "Passer la commande"
  return <Menu customNavigate={() => navigate("/Pass_commande")} />;
}
