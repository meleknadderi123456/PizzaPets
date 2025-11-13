import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function PizzaManagement() {
  const [pizzas, setPizzas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPizza, setEditingPizza] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    ingredients: [],
    image: ''
  });

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/pizzas');
      setPizzas(res.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      if (editingPizza) {
        // Modification
        await axios.put(
          `http://localhost:5000/api/admin/pizzas/${editingPizza._id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        // Ajout
        await axios.post(
          'http://localhost:5000/api/admin/pizzas',
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      
      fetchPizzas();
      resetForm();
      alert(editingPizza ? 'Pizza modifiée !' : 'Pizza ajoutée !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'opération');
    }
  };

  const deletePizza = async (pizzaId) => {
    if (window.confirm('Supprimer cette pizza ?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/admin/pizzas/${pizzaId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchPizzas();
        alert('Pizza supprimée !');
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const editPizza = (pizza) => {
    setEditingPizza(pizza);
    setFormData({
      nom: pizza.nom,
      description: pizza.description,
      prix: pizza.prix,
      ingredients: pizza.ingredients,
      image: pizza.image
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      description: '',
      prix: '',
      ingredients: [],
      image: ''
    });
    setEditingPizza(null);
    setShowForm(false);
  };

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>Gestion du Menu Pizzas</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Ajouter une Pizza
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editingPizza ? 'Modifier' : 'Ajouter'} une Pizza</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Nom de la pizza"
                value={formData.nom}
                onChange={(e) => setFormData({...formData, nom: e.target.value})}
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Prix"
                step="0.01"
                value={formData.prix}
                onChange={(e) => setFormData({...formData, prix: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="URL de l'image"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
              <input
                type="text"
                placeholder="Ingrédients (séparés par des virgules)"
                value={formData.ingredients.join(', ')}
                onChange={(e) => setFormData({
                  ...formData, 
                  ingredients: e.target.value.split(',').map(i => i.trim())
                })}
                required
              />
              
              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingPizza ? 'Modifier' : 'Ajouter'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary">
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="pizzas-grid">
        {pizzas.map(pizza => (
          <div key={pizza._id} className="pizza-card">
            <img src={pizza.image} alt={pizza.nom} />
            <div className="pizza-info">
              <h3>{pizza.nom}</h3>
              <p>{pizza.description}</p>
              <div className="pizza-ingredients">
                {pizza.ingredients.join(', ')}
              </div>
              <div className="pizza-price">{pizza.prix} €</div>
            </div>
            <div className="pizza-actions">
              <button onClick={() => editPizza(pizza)} className="btn-edit">
                ✏️ Modifier
              </button>
              <button onClick={() => deletePizza(pizza._id)} className="btn-delete">
                🗑️ Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}