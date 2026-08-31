import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layers, Inbox, Loader2, CheckCircle2, Archive,
  ChevronLeft, ChevronRight, ArrowUp, ArrowDown, Minus,
} from 'lucide-react';
import { getAllTickets } from '../api/ticketApi';

const PAGE_SIZE = 5;

function initiales(nom) {
  if (!nom) return '?';
  return nom.split(' ').map((p) => p.charAt(0).toUpperCase()).slice(0, 2).join('');
}

function situationIcon(priorite) {
  if (priorite === 'HAUTE') return <ArrowUp size={15} color="#EF4444" />;
  if (priorite === 'BASSE') return <ArrowDown size={15} color="#22C55E" />;
  return <Minus size={15} color="#94A3B8" />;
}

const STATUT_COLOR = {
  OUVERT: '#3B6FE0',
  EN_COURS: '#7C5CFC',
  RESOLU: '#22C55E',
  FERME: '#6B7686',
};
const STATUT_LABEL = {
  OUVERT: 'Ouvert',
  EN_COURS: 'En cours',
  RESOLU: 'Résolu',
  FERME: 'Fermé',
};

function StatCard({ label, value, sub, color, Icon }) {
  return (
    <div style={{ background: color, borderRadius: 14, padding: '18px 20px', color: 'white', position: 'relative', overflow: 'hidden' }}>
      <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.95, marginBottom: 14 }}>{label}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: 30, lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>{sub}</div>
        </div>
        <span style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(255,255,255,0.22)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color="white" />
        </span>
      </div>
    </div>
  );
}

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [filtrePeriode, setFiltrePeriode] = useState('TOUT');
  const [filtreStatut, setFiltreStatut] = useState('');
  const [filtrePriorite, setFiltrePriorite] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getAllTickets();
        setTickets(data);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger les données');
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  if (loading) return <div className="gt-empty">Chargement...</div>;

  const maintenant = new Date();

  const ticketsPeriode = tickets.filter((ticket) => {
    if (filtrePeriode === 'TOUT') return true;

    const dateTicket = new Date(ticket.dateCreation);

    if (filtrePeriode === 'AUJOURDHUI') {
      return dateTicket.toDateString() === maintenant.toDateString();
    }

    if (filtrePeriode === 'SEMAINE') {
      const debutSemaine = new Date(maintenant);
      debutSemaine.setDate(maintenant.getDate() - 7);
      return dateTicket >= debutSemaine;
    }

    if (filtrePeriode === 'MOIS') {
      return (
        dateTicket.getMonth() === maintenant.getMonth() &&
        dateTicket.getFullYear() === maintenant.getFullYear()
      );
    }

    if (filtrePeriode === 'ANNEE') {
      return dateTicket.getFullYear() === maintenant.getFullYear();
    }

    return true;
  });

  const ticketsFiltres = ticketsPeriode.filter((ticket) => {
    const matchStatut =
      filtreStatut === '' || ticket.statut === filtreStatut;

    const matchPriorite =
      filtrePriorite === '' || ticket.priorite === filtrePriorite;

    return matchStatut && matchPriorite;
  });

  const ouverts = ticketsFiltres.filter((t) => t.statut === 'OUVERT');
  const enCours = ticketsFiltres.filter((t) => t.statut === 'EN_COURS');
  const resolus = ticketsFiltres.filter((t) => t.statut === 'RESOLU');
  const fermes = ticketsFiltres.filter((t) => t.statut === 'FERME');

  const tousRecents = [...ticketsFiltres].sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation));
  const totalPages = Math.max(1, Math.ceil(tousRecents.length / PAGE_SIZE));
  const pageTickets = tousRecents.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="gt-page-header">
        <div>
          <h1 style={{ fontFamily: 'Inter', fontSize: '28px', marginBottom: '20px', color: '#02363a' }}>Tableau de bord</h1>
          <p className="gt-page-subtitle">Vue d'ensemble de l'activité des tickets</p>
          <div className="gt-dashboard-filters">
            <select
              value={filtrePeriode}
              onChange={(e) => setFiltrePeriode(e.target.value)}
              className="gt-filter-select"
            >
              <option value="TOUT">Toutes les périodes</option>
              <option value="AUJOURDHUI">Aujourd'hui</option>
              <option value="SEMAINE">Cette semaine</option>
              <option value="MOIS">Ce mois</option>
              <option value="ANNEE">Cette année</option>
            </select>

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
        </div>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', marginBottom: '20px' }}>
        <StatCard label="Total tickets" value={tickets.length} sub="Toutes périodes" color="var(--navy-900)" Icon={Layers} />
        <StatCard label="Ouverts" value={ouverts.length} sub="Total actuel" color="#3B6FE0" Icon={Inbox} />
        <StatCard label="En cours" value={enCours.length} sub="Total actuel" color="#7C5CFC" Icon={Loader2} />
        <StatCard label="Résolus" value={resolus.length} sub="Total actuel" color="#22C55E" Icon={CheckCircle2} />
        <StatCard label="Fermés" value={fermes.length} sub="Total actuel" color="#6B7686" Icon={Archive} />
      </div>

      <div className="gt-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px' }}>
          <div>
            <h3 style={{ fontSize: 16, marginBottom: 2 }}>Tickets récents</h3>
            <p style={{ fontSize: 12, color: 'var(--ink-muted)', margin: 0 }}>{tickets.length} ticket{tickets.length > 1 ? 's' : ''} au total</p>
          </div>
          <Link to="/tickets" className="gt-btn gt-btn-secondary">Voir tous les tickets →</Link>
        </div>

        {pageTickets.length === 0 ? (
          <div className="gt-empty">Aucun ticket pour le moment.</div>
        ) : (
          <>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  {['Ticket', 'Statut', 'Date', 'Priorité', ''].map((h) => (
                    <th key={h} style={{
                      textAlign: 'left', padding: '10px 22px', fontSize: 11,
                      textTransform: 'uppercase', letterSpacing: '0.04em',
                      color: 'var(--ink-muted)', borderBottom: '1px solid var(--border)',
                      borderTop: '1px solid var(--border)',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageTickets.map((ticket) => (
                  <tr key={ticket.idTicket} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 22px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{
                          width: 32, height: 32, borderRadius: '50%', background: 'var(--blue-soft)',
                          color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 700, flexShrink: 0,
                        }}>
                          {initiales(ticket.nomDeclarant)}
                        </span>
                        <div>
                          <div style={{ fontWeight: 600 }}>#{ticket.numeroTicket} · {ticket.nomCategorie}</div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)', maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {ticket.descriptionTicket}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 22px', color: STATUT_COLOR[ticket.statut] || '#6B7686', fontWeight: 600 }}>
                      {STATUT_LABEL[ticket.statut] || ticket.statut}
                    </td>
                    <td style={{ padding: '12px 22px', color: 'var(--ink-muted)' }}>
                      {ticket.dateCreation}
                    </td>
                    <td style={{ padding: '12px 22px' }}>{situationIcon(ticket.priorite)}</td>
                    <td style={{ padding: '12px 22px', textAlign: 'right' }}>
                      <button
                        onClick={() => navigate(`/tickets/${ticket.idTicket}`)}
                        style={{
                          background: 'var(--navy-900)', color: 'white', border: 'none',
                          borderRadius: 999, padding: '7px 16px', fontSize: 12, fontWeight: 700,
                          cursor: 'pointer', fontFamily: "'Manrope', sans-serif",
                        }}
                      >
                        Voir détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  style={pagerBtnStyle(page === 1)}
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    style={{
                      ...pagerBtnStyle(false),
                      background: n === page ? 'var(--blue)' : 'transparent',
                      color: n === page ? 'white' : 'var(--ink)',
                    }}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  style={pagerBtnStyle(page === totalPages)}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function pagerBtnStyle(disabled) {
  return {
    width: 28, height: 28, borderRadius: 6, border: '1px solid var(--border)',
    background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
    fontSize: 12, fontWeight: 600,
  };
}

export default Dashboard;