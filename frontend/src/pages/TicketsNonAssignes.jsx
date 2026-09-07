import { useEffect, useState } from 'react';
import { getTicketsNonAssignes, assignerTicket } from '../api/ticketApi';
import { getAllUtilisateurs } from '../api/utilisateurApi';
import { getUtilisateurConnecte } from '../api/authApi';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';

function TicketsNonAssignes() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState([]);
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [erreur, setErreur] = useState('');
  const [confirmation, setConfirmation] = useState(null); // { idTicket, idUtilisateur, nomUtilisateur, numeroTicket }
  const utilisateur = getUtilisateurConnecte();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const t = await getTicketsNonAssignes();
      setTickets(t);
      const u = await getAllUtilisateurs();
      setUtilisateurs(u);
    } catch (err) {
      console.error(err);
      setErreur('Impossible de charger les données');
    }
  };

  const demanderConfirmation = (ticket, idUtilisateur) => {
    if (!idUtilisateur) return;
    const u = utilisateurs.find((u) => String(u.idUtlisateur) === String(idUtilisateur));
    setConfirmation({
      idTicket: ticket.idTicket,
      idUtilisateur,
      nomUtilisateur: u ? `${u.prenomUtilisateur} ${u.nomUtlisateur}` : '',
      numeroTicket: ticket.numeroTicket,
    });
  };

  const confirmerAssignation = async () => {
    try {
      await assignerTicket(confirmation.idTicket, confirmation.idUtilisateur, utilisateur.idUtilisateur);
      setTickets((prev) => prev.filter((t) => t.idTicket !== confirmation.idTicket));
      setConfirmation(null);
      showToast('Assignation confirmée');
    } catch (err) {
      console.error(err);
      showToast("Erreur lors de l'assignation", 'error');
      setErreur(err.response?.data?.message || "Erreur lors de l'assignation");
      setConfirmation(null);
    }
  };

  return (
    <div>
      <div className="gt-page-header">
        <div>
          <h1 style={{fontFamily: 'Inter',fontSize: '30px', marginBottom: '40px', color: '#02363a' }}>Tickets non assignés</h1>
          <p className="gt-page-subtitle">Assignez un technicien à chaque ticket</p>
        </div>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      {tickets.length === 0 ? (
        <div className="gt-card gt-empty">Tous les tickets sont assignés.</div>
      ) : (
        <div className="gt-table-wrap">
          <table>
            <thead>
              <tr>
                <th>N°</th>
                <th>Description</th>
                <th>Priorité</th>
                <th>Déclarant</th>
                <th>Assigner à</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.idTicket}>
                  <td>#{ticket.numeroTicket}</td>
                  <td>{ticket.descriptionTicket}</td>
                  <td><span className={`gt-badge gt-badge-${ticket.priorite?.toLowerCase()}`}>{ticket.priorite}</span></td>
                  <td>{ticket.nomDeclarant}</td>
                  <td>
                    <select
                      onChange={(e) => demanderConfirmation(ticket, e.target.value)}
                      value=""
                    >
                      <option value="">-- Choisir --</option>
                      {utilisateurs
                        .filter((u) => u.idUtlisateur !== ticket.idDeclarant)
                        .map((u) => (
                          <option key={u.idUtlisateur} value={u.idUtlisateur}>
                            {u.prenomUtilisateur} {u.nomUtlisateur}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {confirmation && (
        <ConfirmDialog
          titre="Confirmer l'assignation"
          message={`Assigner le ticket #${confirmation.numeroTicket} à ${confirmation.nomUtilisateur} ?`}
          texteConfirmer="Assigner"
          onConfirmer={confirmerAssignation}
          onAnnuler={() => setConfirmation(null)}
        />
      )}
    </div>
  );
}

export default TicketsNonAssignes;