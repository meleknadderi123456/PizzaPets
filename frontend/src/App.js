import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Accueil from "./pages/Accueil";
import UtilisateurAdmin from "./pages/UtilisateurAdmin"; 
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import "./App.css";


function App() {
  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/utilisateur-admin" element={<UtilisateurAdmin />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/Admin-dashbord"  element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        
        {/* autres routes */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;