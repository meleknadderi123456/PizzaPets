import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ComplaintManagement() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const markAsResolved = async (complaintId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/admin/complaints/${complaintId}`,
        { status: 'résolue' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchComplaints();
      alert('Réclamation marquée comme résolue !');
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return (
    <div className="management-section">
      <h2>Gestion des Réclamations</h2>
      
      <div className="complaints-list">
        {complaints.map(complaint => (
          <div key={complaint._id} className={`complaint-card ${complaint.status}`}>
            <div className="complaint-header">
              <h3>Réclamation de {complaint.user?.nom} {complaint.user?.prenom}</h3>
              <span className={`status-badge ${complaint.status}`}>
                {complaint.status}
              </span>
            </div>
            
            <div className="complaint-content">
              <p><strong>Sujet:</strong> {complaint.sujet}</p>
              <p><strong>Message:</strong> {complaint.message}</p>
              <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleString()}</p>
            </div>

            {complaint.status === 'en attente' && (
              <div className="complaint-actions">
                <button 
                  onClick={() => markAsResolved(complaint._id)}
                  className="btn-primary"
                >
                  Marquer comme résolue
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}