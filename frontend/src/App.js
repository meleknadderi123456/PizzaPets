import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Accueil from "./pages/Accueil";
import UtilisateurAdmin from "./pages/UtilisateurAdmin"; 
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import ChangePassword from "./pages/ChangePassword"; // ✅ Import ajouté

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages utilisateur */}
        <Route path="/" element={<Accueil />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/menu" element={<Menu />} />

        {/* Page changement mot de passe */}
        <Route path="/change-password" element={<ChangePassword />} /> {/* ✅ Route ajoutée */}

        {/* Admin */}
        <Route path="/utilisateur-admin" element={<UtilisateurAdmin />} />
        <Route path="/Admin-dashbord" element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;
