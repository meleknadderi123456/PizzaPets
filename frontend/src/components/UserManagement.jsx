import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // ⬅️ Import SweetAlert2
import "./UserManagement.css";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/all-users");
      console.log("Users fetched:", res.data);
      setUsers(res.data);
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const handleEditClick = (user) => {
    setEditUser(user._id);
    setFormData({
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      adresse: user.adresse,
      telephone: user.telephone,
    });
  };

  // 🔹 Contrôle de saisie pour téléphone et email
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "telephone") {
      // Autorise uniquement les chiffres et max 8 caractères
      if (/^\d{0,8}$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else if (name === "email") {
      // Autorise uniquement un email valide (regex simple)
      if (value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const updateUser = async (e) => {
    e.preventDefault();

    // Validation téléphone avant envoi
    if (formData.telephone && formData.telephone.length !== 8) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Le numéro de téléphone doit contenir exactement 8 chiffres.",
      });
      return;
    }

    // Validation email avant envoi
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Veuillez saisir une adresse email valide.",
      });
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/auth/update-user/${editUser}`,
        formData
      );
      console.log(res.data);
      setEditUser(null);
      fetchUsers();
    } catch (error) {
      console.error("Erreur:", error.response?.data || error);
    }
  };

  const deleteUser = async (id) => {
    const result = await Swal.fire({
      title: "Supprimer cet utilisateur ?",
      text: "Cette action est irréversible !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`http://localhost:5000/api/auth/delete-user/${id}`);
      Swal.fire({
        icon: "success",
        title: "Utilisateur supprimé",
        timer: 1500,
        showConfirmButton: false,
      });
      fetchUsers();
    } catch (error) {
      console.error("Erreur:", error);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Impossible de supprimer cet utilisateur",
      });
    }
  };

  return (
    <div className="management-section">
      <h2>Gestion des Utilisateurs</h2>

      {editUser && (
        <form onSubmit={updateUser} className="edit-form">
          <h3>Modifier Utilisateur</h3>
          <input
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="Nom"
            required
          />
          <input
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            placeholder="Prénom"
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            name="adresse"
            value={formData.adresse}
            onChange={handleChange}
            placeholder="Adresse"
          />
          <input
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            placeholder="Téléphone"
          />

          <button type="submit" className="btn-save">Sauvegarder</button>
          <button type="button" className="btn-cancel" onClick={() => setEditUser(null)}>
            Annuler
          </button>
        </form>
      )}

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Adresse</th>
              <th>Téléphone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.nom}</td>
                <td>{user.prenom}</td>
                <td>{user.email}</td>
                <td>{user.adresse}</td>
                <td>{user.telephone}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEditClick(user)}>
                    Modifier
                  </button>
                  <button className="btn-delete" onClick={() => deleteUser(user._id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
