import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { getTicketsEnAttente } from '../api/ticketApi';

function joursDepuis(dateStr) {
  if (!dateStr) return null;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function TicketsEnAttente() {
  const [tickets, setTickets] = useState([]);
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getTicketsEnAttente();
        setTickets(data);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger les tickets en attente');
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  if (loading) return <div className="gt-empty">Chargement...</div>;

  return (
    <div>
      <div className="gt-page-header">
        <div>
          <h1 style={{fontFamily: 'Inter',fontSize: '30px', marginBottom: '40px', color: '#02363a' }}>Cas en attente</h1>
          <p className="gt-page-subtitle">Tickets sans mise à jour depuis plus de 96 heures</p>
        </div>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      {tickets.length === 0 ? (
        <div className="gt-card gt-empty">Aucun ticket en attente critique pour le moment.</div>
      ) : (
        <div className="gt-table-wrap">
          <table>
            <thead>
              <tr>
                <th>N°</th>
                <th>Description</th>
                <th>Priorité</th>
                <th>Statut</th>
                <th>Assigné à</th>
                <th>Inactif depuis</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.idTicket} onClick={() => navigate(`/tickets/${ticket.idTicket}`)}>
                  <td>#{ticket.numeroTicket}</td>
                  <td>{ticket.descriptionTicket}</td>
                  <td><span className={`gt-badge gt-badge-${ticket.priorite?.toLowerCase()}`}>{ticket.priorite}</span></td>
                  <td><span className={`gt-badge gt-badge-${ticket.statut?.toLowerCase()}`}>{ticket.statut}</span></td>
                  <td>{ticket.nomAssigne}</td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--red)', fontWeight: 600, fontSize: '13px' }}>
                      <AlertTriangle size={14} />
                      {joursDepuis(ticket.dateMiseAJour || ticket.dateCreation)} jours
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TicketsEnAttente;