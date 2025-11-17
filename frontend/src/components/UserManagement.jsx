import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null); // utilisateur en édition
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
      const res = await axios.get('http://localhost:5000/api/auth/all-users');
      setUsers(res.data);
    } catch (error) {
      console.error('Erreur:', error);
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
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/auth/update-user/${editUser}`,
      formData,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setEditUser(null);
    fetchUsers();
  } catch (error) {
    console.error("Erreur:", error.response?.data || error);
  }
};

  return (
    <div className="management-section">
      <h2>Gestion des Utilisateurs</h2>

      {/* FORMULAIRE MODIFICATION */}
      {editUser && (
        <form onSubmit={updateUser} className="edit-form">
          <h3>Modifier Utilisateur</h3>
          <input name="nom" value={formData.nom} onChange={handleChange} />
          <input name="prenom" value={formData.prenom} onChange={handleChange} />
          <input name="email" value={formData.email} onChange={handleChange} />
          <input name="adresse" value={formData.adresse} onChange={handleChange} />
          <input name="telephone" value={formData.telephone} onChange={handleChange} />

          <button type="submit">Sauvegarder</button>
          <button type="button" onClick={() => setEditUser(null)}>Annuler</button>
        </form>
      )}

      {/* TABLE DES USERS */}
      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prenom</th>
              <th>Email</th>
              <th>Adresse</th>
              <th>Telephone</th>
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
                  <button onClick={() => handleEditClick(user)}>Modifier</button>
                  <button onClick={() => deleteUser(user._id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
