import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllTickets } from '../api/ticketApi';

function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('');
  const [filtrePriorite, setFiltrePriorite] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getAllTickets();
        setTickets(data);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger les tickets');
      }
    };
    fetchTickets();
  }, []);

  const ticketsFiltres = tickets.filter((ticket) => {
    const matchRecherche =
      ticket.numeroTicket?.toString().includes(recherche) ||
      ticket.descriptionTicket
        ?.toLowerCase()
        .includes(recherche.toLowerCase());

    const matchStatut =
      filtreStatut === '' || ticket.statut === filtreStatut;

    const matchPriorite =
      filtrePriorite === '' || ticket.priorite === filtrePriorite;

    return matchRecherche && matchStatut && matchPriorite;
  });

  const tousRecents = [...ticketsFiltres].sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation));

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{fontFamily: 'Inter', fontSize: '30px', marginBottom: '20px', color: '#02363a' }}>Liste des tickets</h2>
        <Link to="/tickets/nouveau">
          <button style={{
            backgroundColor: '#02363a',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px'
          }}>+ Nouveau ticket</button>
        </Link>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <div className="gt-filters">
        <div className="gt-filter-group">
          <input
            type="text"
            placeholder="🔍 Rechercher un ticket..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="gt-filter-input"
          />

          <select
            value={filtreStatut}
            onChange={(e) => setFiltreStatut(e.target.value)}
            className="gt-filter-select"
          >
            <option value="">Tous les statuts</option>
            <option value="OUVERT">Ouvert</option>
            <option value="EN_COURS">En cours</option>
            <option value="RESOLU">Résolu</option>
            <option value="FERME">Fermé</option>
          </select>

          <select
            value={filtrePriorite}
            onChange={(e) => setFiltrePriorite(e.target.value)}
            className="gt-filter-select"
          >
            <option value="">Toutes les priorités</option>
            <option value="BASSE">Basse</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="HAUTE">Haute</option>
          </select>
        </div>

        <div className="gt-filter-count">
          {ticketsFiltres.length} ticket(s)
        </div>
      </div>

      <div className="gt-table-wrap">
        <table>
          <thead>
            <tr>
              <th>N° Ticket</th>
              <th>Description</th>
              <th>Priorité</th>
              <th>Statut</th>
              <th>Catégorie</th>
              <th>Assigné à</th>
            </tr>
          </thead>
          <tbody>
            {tousRecents.map((ticket) => (
              <tr
                key={ticket.idTicket}
                onClick={() => navigate(`/tickets/${ticket.idTicket}`)}
                style={{ cursor: 'pointer' }}
              >
                <td>{ticket.numeroTicket}</td>
                <td>{ticket.descriptionTicket}</td>
                <td><span className={`gt-badge gt-badge-${ticket.priorite?.toLowerCase()}`}>{ticket.priorite}</span></td>
                <td><span className={`gt-badge gt-badge-${ticket.statut?.toLowerCase()}`}>{ticket.statut}</span></td>
                <td>{ticket.nomCategorie}</td>
                <td>{ticket.nomAssigne}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TicketList;