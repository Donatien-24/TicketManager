import { Fragment,useEffect, useState } from 'react';
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { Ticket, CheckCircle2, Flame, UserX } from 'lucide-react';
import { getAllTickets } from '../api/ticketApi';

const CAT_PALETTE = ['#3B6FE0', '#22C55E', '#F5A623', '#C0392B', '#8B5CF6', '#0EA5E9', '#EC4899'];
const PRIORITES = ['BASSE', 'MOYENNE', 'HAUTE'];
const PRIORITE_LABEL = { BASSE: 'Basse', MOYENNE: 'Moyenne', HAUTE: 'Haute' };

// ---- utilitaires dates ----
function lastNDays(n) {
  const arr = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    arr.push(d);
  }
  return arr;
}
const keyOf = (d) => d.toISOString().slice(0, 10);
const keyOfStr = (s) => (s ? String(s).slice(0, 10) : null);

function countByDay(list, accessor, days) {
  const map = {};
  days.forEach((d) => { map[keyOf(d)] = 0; });
  list.forEach((item) => {
    const k = keyOfStr(accessor(item));
    if (k && k in map) map[k] += 1;
  });
  return days.map((d) => ({
    label: d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
    value: map[keyOf(d)],
  }));
}

function pctChange(values) {
  const half = Math.floor(values.length / 2);
  const first = values.slice(0, half).reduce((a, b) => a + b, 0);
  const second = values.slice(half).reduce((a, b) => a + b, 0);
  if (first === 0 && second === 0) return null; // pas assez de données
  if (first === 0) return 100;
  return Math.round(((second - first) / first) * 100);
}

// ---- tooltip commune ----
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: '#16202E', color: 'white', padding: '10px 12px', borderRadius: '8px',
      fontSize: '12px', fontFamily: "'Inter', sans-serif", boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
    }}>
      {label && <div style={{ fontWeight: 700, marginBottom: 4, opacity: 0.7 }}>{label}</div>}
      {payload.map((p) => (
        <div key={p.dataKey || p.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: p.color }} />
          {p.name} <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
}

// ---- carte stat avec sparkline ----
function StatCardTrend({ label, value, trend, color, Icon }) {
  const variation = pctChange(trend);
  const chartData = trend.map((v, i) => ({ i, v }));
  const hausse = variation >= 0;

  return (
    <div className="gt-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: 4 }}>{label}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: '22px' }}>{value}</span>
            {variation !== null && (
              <span style={{ fontSize: '11px', fontWeight: 700, color: hausse ? '#1B8A4A' : 'var(--red)' }}>
                {hausse ? '+' : ''}{variation}%
              </span>
            )}
          </div>
        </div>
        <span style={{
          width: 30, height: 30, borderRadius: 8, background: `${color}1A`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color,
        }}>
          <Icon size={15} />
        </span>
      </div>

      <div style={{ height: 32, marginTop: 10 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Analyse() {
  const [tickets, setTickets] = useState([]);
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(true);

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
  if (tickets.length === 0) {
    return (
      <div>
        <div className="gt-page-header">
          <div>
            <h1>Analyse &amp; répartition</h1>
            <p className="gt-page-subtitle">Vue statistique de l'ensemble des tickets</p>
          </div>
        </div>
        <div className="gt-card gt-empty">Aucune donnée à analyser pour le moment.</div>
      </div>
    );
  }

  const days14 = lastNDays(14);
  const days30 = lastNDays(30);

  const trendTotal = countByDay(tickets, (t) => t.dateCreation, days14).map((d) => d.value);
  const trendResolus = countByDay(tickets, (t) => t.dateResolution || t.dateFermeture, days14).map((d) => d.value);
  const trendHaute = countByDay(tickets.filter((t) => t.priorite === 'HAUTE'), (t) => t.dateCreation, days14).map((d) => d.value);
  const trendNonAssignes = countByDay(tickets.filter((t) => t.nomAssigne === 'Non assigné'), (t) => t.dateCreation, days14).map((d) => d.value);

  const createdPerDay = countByDay(tickets, (t) => t.dateCreation, days30);
  const resolvedPerDay = countByDay(tickets, (t) => t.dateResolution || t.dateFermeture, days30);
  const dataEvolution = days30.map((_, i) => ({
    label: createdPerDay[i].label,
    crees: createdPerDay[i].value,
    resolus: resolvedPerDay[i].value,
  }));

  const nbResolus = tickets.filter((t) => t.statut === 'RESOLU' || t.statut === 'FERME').length;
  const tauxGlobal = Math.round((nbResolus / tickets.length) * 100);

  const hauteTickets = tickets.filter((t) => t.priorite === 'HAUTE');
  const hauteResolus = hauteTickets.filter((t) => t.statut === 'RESOLU' || t.statut === 'FERME').length;
  const tauxHaute = hauteTickets.length ? Math.round((hauteResolus / hauteTickets.length) * 100) : 0;

  const parCategorie = {};
  tickets.forEach((t) => {
    const cat = t.nomCategorie || 'Non catégorisé';
    parCategorie[cat] = (parCategorie[cat] || 0) + 1;
  });
  const categories = Object.entries(parCategorie).sort((a, b) => b[1] - a[1]);
  const catColor = (i) => CAT_PALETTE[i % CAT_PALETTE.length];

  const matrice = categories.map(([cat]) =>
    PRIORITES.map((p) => tickets.filter((t) => (t.nomCategorie || 'Non catégorisé') === cat && t.priorite === p).length)
  );
  const maxCell = Math.max(1, ...matrice.flat());

  return (
    <div>
      <div className="gt-page-header">
        <div>
          <h1 style={{ fontFamily: 'Inter', fontSize: '30px', marginBottom: '20px', color: '#02363a' }}>Analyse &amp; répartition</h1>
          <p className="gt-page-subtitle">Vue statistique de l'ensemble des tickets</p>
        </div>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' }}>
        <StatCardTrend label="Total tickets" value={tickets.length} trend={trendTotal} color="#3B6FE0" Icon={Ticket} />
        <StatCardTrend label="Résolus" value={nbResolus} trend={trendResolus} color="#22C55E" Icon={CheckCircle2} />
        <StatCardTrend label="Haute priorité" value={hauteTickets.length} trend={trendHaute} color="#C0392B" Icon={Flame} />
        <StatCardTrend label="Non assignés" value={tickets.filter((t) => t.nomAssigne === 'Non assigné').length} trend={trendNonAssignes} color="#F5A623" Icon={UserX} />
      </div>

      <div className="gt-card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
          <div>
            <h3 style={{ fontSize: '15px', marginBottom: '2px' }}>Évolution des tickets</h3>
            <p style={{ fontSize: '12px', color: 'var(--ink-muted)', margin: 0 }}>Créés vs résolus — 30 derniers jours</p>
          </div>
          <div style={{ display: 'flex', gap: '14px', fontSize: '12px', color: 'var(--ink-muted)' }}>
            <span><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3B6FE0', display: 'inline-block', marginRight: 5 }} />Créés</span>
            <span><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', display: 'inline-block', marginRight: 5 }} />Résolus</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={dataEvolution}>
            <defs>
              <linearGradient id="gradCrees" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B6FE0" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#3B6FE0" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradResolus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#EEF1F6" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6B7686' }} axisLine={{ stroke: '#E2E6EF' }} tickLine={false} interval={4} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#6B7686' }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="crees" name="Créés" stroke="#3B6FE0" strokeWidth={2} fill="url(#gradCrees)" />
            <Area type="monotone" dataKey="resolus" name="Résolus" stroke="#22C55E" strokeWidth={2} fill="url(#gradResolus)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr 1fr', gap: '20px' }}>

        {/* Donut concentrique taux de résolution */}
        <div className="gt-card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: '8px' }}>
            Taux de résolution
          </h3>
          <div style={{ position: 'relative', height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{ value: nbResolus }, { value: tickets.length - nbResolus }]} dataKey="value"
                     cx="50%" cy="50%" innerRadius={68} outerRadius={82} startAngle={90} endAngle={-270} stroke="none">
                  <Cell fill="#3B6FE0" />
                  <Cell fill="#EEF1F6" />
                </Pie>
                <Pie data={[{ value: hauteResolus }, { value: hauteTickets.length - hauteResolus }]} dataKey="value"
                     cx="50%" cy="50%" innerRadius={48} outerRadius={62} startAngle={90} endAngle={-270} stroke="none">
                  <Cell fill="#22C55E" />
                  <Cell fill="#EEF1F6" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: '26px' }}>{tauxGlobal}%</span>
              <span style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>global</span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '12px', color: 'var(--ink-muted)', marginTop: '6px' }}>
            <span><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3B6FE0', display: 'inline-block', marginRight: 5 }} />Global {tauxGlobal}%</span>
            <span><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', display: 'inline-block', marginRight: 5 }} />Haute {tauxHaute}%</span>
          </div>
        </div>

        {/* Matrice catégorie x priorité */}
        <div className="gt-card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: '14px' }}>
            Densité catégorie / priorité
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: `90px repeat(${PRIORITES.length}, 1fr)`, gap: '6px', alignItems: 'center' }}>
            <span />
            {PRIORITES.map((p) => (
              <span key={p} style={{ fontSize: '11px', color: 'var(--ink-muted)', textAlign: 'center' }}>{PRIORITE_LABEL[p]}</span>
            ))}
            {categories.map(([cat], rowIdx) => (
              <Fragment key={cat}>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--ink)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat}
                </span>

                {matrice[rowIdx].map((val, colIdx) => (
                  <div
                    key={`${cat}-${colIdx}`}
                    title={`${val} ticket${val > 1 ? 's' : ''}`}
                    style={{
                      height: 30,
                      borderRadius: 6,
                      background: `rgba(59,111,224,${0.08 + 0.7 * (val / maxCell)})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: val / maxCell > 0.5 ? 'white' : 'var(--ink)',
                    }}
                  >
                    {val > 0 ? val : ''}
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--ink-muted)', marginTop: '10px' }}>
            <span>Faible</span>
            <span>Élevé</span>
          </div>
        </div>

        {/* Top catégories */}
        <div className="gt-card">
          <h3 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: '14px' }}>
            Top catégories
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {categories.map(([cat, count], i) => {
              const pct = Math.round((count / tickets.length) * 100);
              const color = catColor(i);
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: '50%', background: `${color}1A`, color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '11px', fontWeight: 700, flexShrink: 0,
                    }}>
                      {cat.charAt(0).toUpperCase()}
                    </span>
                    <span style={{ fontSize: '13px', flex: 1 }}>{cat}</span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-muted)' }}>{pct}%</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, background: 'var(--slate-soft)', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', borderRadius: 999, background: color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analyse;