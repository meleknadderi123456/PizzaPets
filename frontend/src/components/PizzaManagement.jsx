import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function PizzaManagement() {
  const [pizzas, setPizzas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    tailles: {}, // Exemple : { Mini: 5, Moyenne: 8, Familiale: 12 }
    ingredients: [],
    image: ''
  });

  const taillesDisponibles = ['Mini', 'Moyenne', 'Familiale'];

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

  const handleTailleChange = (taille, value) => {
    setFormData(prev => ({
      ...prev,
      tailles: {
        ...prev.tailles,
        [taille]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérifier que tous les prix sont remplis et valides
    for (const taille of Object.keys(formData.tailles)) {
      if (!formData.tailles[taille] || isNaN(parseFloat(formData.tailles[taille]))) {
        alert(`Veuillez entrer un prix valide pour ${taille}`);
        return;
      }
    }

    try {
      const token = localStorage.getItem('token');

      // Préparer les données avec prix en nombre
      const dataToSend = {
        ...formData,
        tailles: Object.fromEntries(
          Object.entries(formData.tailles).map(([k, v]) => [k, parseFloat(v)])
        )
      };

      await axios.post(
        'http://localhost:5000/api/admin/pizzas',
        dataToSend,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchPizzas();
      resetForm();
      alert('Pizza ajoutée !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'ajout');
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      tailles: {},
      ingredients: [],
      image: ''
    });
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
            <h3>Ajouter une Pizza</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Nom de la pizza"
                value={formData.nom}
                onChange={(e) => setFormData({...formData, nom: e.target.value})}
                required
              />

              <div>
                <strong>Tailles et prix :</strong>
                {taillesDisponibles.map(taille => (
                  <div key={taille}>
                    <label>{taille} :</label>
                    <input
                      type="number"
                      placeholder={`Prix pour ${taille}`}
                      step="0.01"
                      value={formData.tailles[taille] || ''}
                      onChange={(e) => handleTailleChange(taille, e.target.value)}
                      required
                    />
                  </div>
                ))}
              </div>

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
                <button type="submit" className="btn-primary">Ajouter</button>
                <button type="button" onClick={resetForm} className="btn-secondary">Annuler</button>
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
              {Object.keys(pizza.tailles || {}).map(taille => (
                <div key={taille}>{taille} : {pizza.tailles[taille]} €</div>
              ))}
              <div className="pizza-ingredients">
                <strong>Ingrédients :</strong> {pizza.ingredients.join(', ')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
