import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTicket } from '../api/ticketApi';
import { getAllCategories } from '../api/categorieApi';
import { getUtilisateurConnecte } from '../api/authApi';
import { useToast } from '../context/ToastContext';

function TicketCreate() {
  const { showToast } = useToast();
  const [descriptionTicket, setDescriptionTicket] = useState('');
  const [priorite, setPriorite] = useState('MOYENNE');
  const [idCategorie, setIdCategorie] = useState('');

  const [categories, setCategories] = useState([]);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const utilisateur = getUtilisateurConnecte();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cats = await getAllCategories();
        setCategories(cats);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      await createTicket({
        descriptionTicket,
        priorite,
        idCategorie: Number(idCategorie),
        idUtilisateurDeclarant: utilisateur.idUtilisateur,
      });
      showToast('Ticket créé avec succès');
      navigate('/tickets');
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setErreur(Object.values(err.response.data.errors).join(', '));
      } else if (err.response?.data?.message) {
        setErreur(err.response.data.message);
      } else {
        showToast('Erreur lors de la création du ticket', 'error');
        setErreur('Erreur lors de la création du ticket');
      }
    }
  };

  return (
    <div className="gt-form-card">
      <h2 style={{ marginBottom: '20px', color: '#02363a' }}>Nouveau ticket</h2>
      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Description</label>
          <textarea
            value={descriptionTicket}
            onChange={(e) => setDescriptionTicket(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            rows={4}
            required
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Priorité</label>
          <select value={priorite} onChange={(e) => setPriorite(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value="BASSE">Basse</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Catégorie</label>
          <select value={idCategorie} onChange={(e) => setIdCategorie(e.target.value)} style={{ width: '100%', padding: '8px' }} required>
            <option value="">-- Choisir --</option>
            {categories.map((cat) => (
              <option key={cat.idCategorie} value={cat.idCategorie}>{cat.nomCategorie}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="gt-btn gt-btn-primary" style={{ marginBottom: '20px',width: '100%', justifyContent: 'center' }}>Créer</button>
        <button
          type="button"
          onClick={() => navigate('/tickets')}
          className="gt-btn gt-btn-secondary"
          style={{ flex: 1, justifyContent: 'center' }}
        >
          Annuler
        </button>
      </form>
    </div>
  );
}

export default TicketCreate;