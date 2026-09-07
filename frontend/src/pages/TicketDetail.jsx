import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicketById, updateTicket, deleteTicket } from '../api/ticketApi';
import { getAllCategories } from '../api/categorieApi';
import ConfirmDialog from '../components/ConfirmDialog';
import { desassignerTicket } from '../api/ticketApi';
import { getUtilisateurConnecte } from '../api/authApi';
import { useToast } from '../context/ToastContext';

function TicketDetail() {
  const { showToast } = useToast();
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [categories, setCategories] = useState([]);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState(false);
  const [confirmDesassignation, setConfirmDesassignation] = useState(false);
  const utilisateurConnecte = getUtilisateurConnecte();

  // Champs modifiables
  const [descriptionTicket, setDescriptionTicket] = useState('');
  const [priorite, setPriorite] = useState('');
  const [statut, setStatut] = useState('');
  const [idCategorie, setIdCategorie] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTicketById(id);
        setTicket(data);
        setDescriptionTicket(data.descriptionTicket);
        setPriorite(data.priorite);
        setStatut(data.statut);

        const cats = await getAllCategories();
        setCategories(cats);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger le ticket');
      }
    };
    fetchData();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setErreur('');
    setSucces(false);

    try {
      await updateTicket(id, {
        descriptionTicket,
        priorite,
        statut,
        idCategorie: idCategorie ? Number(idCategorie) : null,
      });
      setSucces(true);
      showToast('Ticket mis à jour');
      const data = await getTicketById(id);
      setTicket(data);
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la mise à jour', 'error');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce ticket ?')) return;

    try {
      await deleteTicket(id);
      showToast('Ticket supprimé');
      navigate('/tickets');
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la suppression', 'error');
    }
  };

  const handleDesassigner = async () => {
    try {
      await desassignerTicket(id, utilisateurConnecte.idUtilisateur);
      const data = await getTicketById(id);
      setTicket(data);
      setConfirmDesassignation(false);
    } catch (err) {
      console.error(err);
      setErreur(err.response?.data?.message || 'Erreur lors de la désassignation');
      setConfirmDesassignation(false);
    }
  };

  if (!ticket) return <div style={{ padding: '20px' }}>Chargement...</div>;

  return (
    <div className="gt-form-card">
      <h2 style={{ marginBottom: '30px', color: '#02363a' }}>Ticket #{ticket.numeroTicket}</h2>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}
      {succes && <p style={{ color: 'green' }}>Ticket mis à jour !</p>}

      <div style={{ marginBottom: '15px', fontSize: '13px', color: '#7f8c8d' }}>
        Déclaré par {ticket.nomDeclarant} · Assigné à {ticket.nomAssigne} · Créé le {ticket.dateCreation}
      </div>

      <form onSubmit={handleUpdate}>
        <div style={{ marginBottom: '10px' }}>
          <label>Description</label>
          <textarea
            value={descriptionTicket}
            onChange={(e) => setDescriptionTicket(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            rows={4}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Priorité</label>
          <select
            value={priorite}
            onChange={(e) => setPriorite(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="BASSE">Basse</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Statut</label>
          <select
            value={statut}
            onChange={(e) => setStatut(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="OUVERT">Ouvert</option>
            <option value="EN_COURS">En cours</option>
            <option value="RESOLU">Résolu</option>
            <option value="FERME">Fermé</option>
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Catégorie</label>
          <select
            value={idCategorie}
            onChange={(e) => setIdCategorie(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">-- Ne pas changer --</option>
            {categories.map((cat) => (
              <option key={cat.idCategorie} value={cat.idCategorie}>
                {cat.nomCategorie}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ flex: 1, padding: '10px' }}>
            Enregistrer
          </button>
          <button
            type="button"
            onClick={() => navigate('/tickets')}
            className="gt-btn gt-btn-secondary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Retour
          </button>
          <button type="button" onClick={handleDelete} className="gt-btn gt-btn-danger" style={{ flex: 1, justifyContent: 'center' }}>
            Supprimer
          </button>
        </div>

        {ticket.nomAssigne !== 'Non assigné' && utilisateurConnecte.role === 'RESPONSABLE_IT' && (
          <button
            type="button"
            onClick={() => setConfirmDesassignation(true)}
            className="gt-btn gt-btn-secondary"
            style={{ marginTop: '10px' }}
          >
            Retirer l'assignation
          </button>
        )}
      </form>

      {confirmDesassignation && (
        <ConfirmDialog
          titre="Retirer l'assignation"
          message={`Retirer ${ticket.nomAssigne} de ce ticket ? Le ticket repassera au statut "Ouvert".`}
          texteConfirmer="Retirer"
          danger
          onConfirmer={handleDesassigner}
          onAnnuler={() => setConfirmDesassignation(false)}
        />
      )}
    </div>
  );
}

export default TicketDetail;