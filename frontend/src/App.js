import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from "./components/Menu";
import MenuAccueil from "./components/MenuAccueil"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Accueil from "./pages/Accueil";

import UtilisateurAdmin from "./pages/UtilisateurAdmin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

import ChangePassword from "./pages/ChangePassword"; 
import PizzaManagement from "./components/PizzaManagement";

import Reclamation from "./pages/Reclamation";  // Page Réclamation
import OrderManagement from "./components/OrderManagement";
import RecuCommande from "./pages/RecuCommande"; // si ce n'est pas déjà fait


import "./App.css";
import PassCommande from "./pages/PassCommande";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* -------------------- Pages utilisateur -------------------- */}
        <Route path="/" element={<Accueil />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu-accueil" element={<MenuAccueil />} />

        <Route path="/Pass_commande" element={<PassCommande />} />

        {/* Changement de mot de passe */}
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Page Réclamation */}
        <Route path="/reclamation" element={<Reclamation />} />

        {/* -------------------- Admin -------------------- */}
        <Route path="/utilisateur-admin" element={<UtilisateurAdmin />} />
        <Route path="/Admin-dashbord" element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Gestion des pizzas */}
        <Route path="/admin/pizzas" element={<PizzaManagement />} />
        <Route path="/admin/commandes" element={<OrderManagement />} />
        <Route path="/recu/:id" element={<RecuCommande />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
