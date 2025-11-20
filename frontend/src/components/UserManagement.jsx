import React, { useState, useEffect } from "react";
import axios from "axios";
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const updateUser = async (e) => {
    e.preventDefault();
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
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/auth/delete-user/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Erreur:", error);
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
