import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function PizzaManagement() {
  const [pizzas, setPizzas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    tailles: {},
    ingredients: [],
    image: ''
  });

  const taillesDisponibles = ['Mini', 'Moyenne', 'Familiale'];

  useEffect(() => { fetchPizzas(); }, []);

  const fetchPizzas = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/pizzas');
      setPizzas(res.data);
    } catch (error) { console.error('Erreur:', error); }
  };

  const handleTailleChange = (taille, value) => {
    setFormData(prev => ({
      ...prev,
      tailles: { ...prev.tailles, [taille]: value }
    }));
  };

  const resetForm = () => {
    setFormData({ nom:'', tailles:{}, ingredients:[], image:'' });
    setEditId(null);
    setShowForm(false);
  };

  /* ================= CONTROLE DE SAISIE ================= */
  const validateForm = () => {
    // Nom : au moins 3 lettres uniquement, pas de chiffres ou symboles
    const nomRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,}$/;
    if (!formData.nom || !nomRegex.test(formData.nom.trim())) {
      Swal.fire('Erreur', 'Le nom de la pizza doit contenir au moins 3 lettres et aucun chiffre ni symbole', 'error');
      return false;
    }

    // Tailles et prix
    for (let taille of taillesDisponibles) {
      const price = formData.tailles[taille];
      if (!price || price <= 0) {
        Swal.fire('Erreur', `Prix invalide pour la taille ${taille}`, 'error');
        return false;
      }
    }

    // Logique des prix
    const { Mini, Moyenne, Familiale } = formData.tailles;
    if (!(Mini < Moyenne && Moyenne < Familiale)) {
      Swal.fire('Erreur', 'Les prix doivent respecter : Mini < Moyenne < Familiale', 'error');
      return false;
    }

    // Ingrédients
    if (!formData.ingredients.length || formData.ingredients.some(i => i.trim() === '')) {
      Swal.fire('Erreur', 'Veuillez saisir au moins un ingrédient valide', 'error');
      return false;
    }

    // Image URL (facultatif)
    if (formData.image && !/^https?:\/\//.test(formData.image)) {
      Swal.fire('Erreur', 'URL de l\'image invalide', 'error');
      return false;
    }

    return true;
  };

  // Ajouter / Modifier
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const token = localStorage.getItem("token");

    const dataToSend = {
      ...formData,
      tailles: Object.fromEntries(
        Object.entries(formData.tailles).map(([k,v]) => [k, parseFloat(v)])
      )
    };

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/admin/pizzas/${editId}`,
          dataToSend,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire('Succès', 'Pizza modifiée !', 'success');
      } else {
        await axios.post(
          "http://localhost:5000/api/admin/pizzas",
          dataToSend,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire('Succès', 'Pizza ajoutée !', 'success');
      }

      fetchPizzas();
      resetForm();
    } catch (error) {
      console.error(error);
      Swal.fire('Erreur', 'Erreur lors de l\'enregistrement', 'error');
    }
  };

  // Supprimer
  const deletePizza = async (id) => {
    const result = await Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette pizza sera supprimée définitivement !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(
          `http://localhost:5000/api/admin/pizzas/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire('Supprimée !', 'Pizza supprimée.', 'success');
        fetchPizzas();
      } catch (error) {
        Swal.fire('Erreur', 'Erreur suppression', 'error');
      }
    }
  };

  const editPizza = (pizza) => {
    setEditId(pizza._id);
    setFormData({
      nom: pizza.nom,
      ingredients: pizza.ingredients,
      image: pizza.image,
      tailles: pizza.tailles
    });
    setShowForm(true);
  };

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>Gestion du Menu Pizzas</h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>+ Ajouter une Pizza</button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editId ? "Modifier une pizza" : "Ajouter une pizza"}</h3>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Nom de la pizza" value={formData.nom}
                onChange={(e) => setFormData({...formData, nom:e.target.value})} />

              <div>
                <strong>Tailles et prix :</strong>
                {taillesDisponibles.map(taille => (
                  <div key={taille}>
                    <label>{taille} :</label>
                    <input type="number" placeholder={`Prix ${taille}`}
                      value={formData.tailles[taille]||""}
                      onChange={(e)=>handleTailleChange(taille,e.target.value)} />
                  </div>
                ))}
              </div>

              <input type="text" placeholder="URL image" value={formData.image}
                onChange={(e)=>setFormData({...formData,image:e.target.value})} />

              <input type="text" placeholder="Ingrédients séparés par virgules"
                value={formData.ingredients.join(", ")}
                onChange={(e)=>setFormData({...formData, ingredients:e.target.value.split(",").map(i=>i.trim())})} />

              <div className="form-actions">
                <button className="btn-primary" type="submit">{editId ? "Modifier" : "Ajouter"}</button>
                <button className="btn-secondary" type="button" onClick={resetForm}>Annuler</button>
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
              {Object.keys(pizza.tailles||{}).map(t => (
                <div key={t}>{t} : {pizza.tailles[t]} DT</div>
              ))}
              <div><strong>Ingrédients :</strong> {pizza.ingredients.join(", ")}</div>
              <div className="pizza-actions">
                <button className="btn-edit" onClick={()=>editPizza(pizza)}>Modifier</button>
                <button className="btn-delete" onClick={()=>deletePizza(pizza._id)}>Supprimer</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
