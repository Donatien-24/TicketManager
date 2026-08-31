import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Search, Plus, Wrench, Wifi, Monitor, UserCog, FileText } from 'lucide-react';
import { getAllFiches, rechercherFiches } from '../api/ficheApi';
import { getAllCategories } from '../api/categorieApi';

const ICONES_CATEGORIE = {
  installation: Wrench,
  réseau: Wifi,
  reseau: Wifi,
  logiciel: Monitor,
  logiciels: Monitor,
  compte: UserCog,
};

function iconePour(nom) {
  const key = nom?.toLowerCase().trim();
  return ICONES_CATEGORIE[key] || FileText;
}

function FicheList() {
  const [fiches, setFiches] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const f = await getAllFiches();
      setFiches(f);
      const c = await getAllCategories();
      setCategories(c);
    } catch (err) {
      console.error(err);
      setErreur('Impossible de charger la base de connaissances');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!recherche.trim()) {
      fetchData();
      return;
    }
    try {
      const data = await rechercherFiches(recherche.trim());
      setFiches(data);
    } catch (err) {
      console.error(err);
      setErreur('Erreur lors de la recherche');
    }
  };

  const compteParCategorie = (nomCategorie) =>
    fiches.filter((f) => f.nomCategorie === nomCategorie).length;

  if (loading) return <div className="gt-empty">Chargement...</div>;

  return (
    <div className="gt-kb">
      <div className="gt-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px' }}>
        <div>
          <h1 className="gt-kb-title" style={{ fontFamily: 'Inter', fontSize: '28px', marginBottom: '20px', color: '#02363a' }}>Base de connaissances</h1>
          <p className="gt-page-subtitle">
            Consultez les procédures déjà documentées pour résoudre rapidement vos problèmes courants.
          </p>
        </div>
        <Link to="/base-connaissances/nouvelle" className="gt-btn gt-kb-btn-primary">
          <Plus size={16} /> Nouvelle fiche
        </Link>
      </div>

      <form onSubmit={handleSearch} className="gt-kb-search">
        <div className="gt-kb-search-input">
          <Search size={16} color="#8B87C4" />
          <input
            type="text"
            placeholder="Rechercher par mot-clé (ex: wifi, imprimante...)"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <button type="submit" className="gt-btn" style={{ background: '#1F1B4E', color: 'white' }}>
          Rechercher
        </button>
      </form>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      {fiches.length === 0 ? (
        <div className="gt-kb-empty">
          <div className="gt-kb-empty-icon">
            <BookOpen size={40} color="#4B3FCF" />
          </div>
          <h3>Aucune fiche trouvée</h3>
          <p>
            Il n'y a actuellement aucune procédure documentée dans la base de connaissances.
            Commencez par créer votre première fiche pour aider votre équipe.
          </p>
          <Link to="/base-connaissances/nouvelle" className="gt-btn gt-kb-btn-teal">
            <Plus size={16} /> Créer la première fiche
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {fiches.map((fiche) => (
            <div
              key={fiche.idFiche}
              className="gt-card"
              onClick={() => navigate(`/base-connaissances/${fiche.idFiche}`)}
              style={{ cursor: 'pointer' }}
            >
              <span className="gt-kb-cat-pill">{fiche.nomCategorie}</span>
              <h3 style={{ fontSize: '15px', margin: '10px 0 6px' }}>{fiche.titre}</h3>
              <p style={{ fontSize: '13px', color: 'var(--ink-muted)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {fiche.contenu}
              </p>
              <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginTop: '10px' }}>
                Par {fiche.nomAuteur}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '28px' }}>
        <p className="gt-kb-section-label">Catégories suggérées</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px' }}>
          {categories.map((cat) => {
            const Icon = iconePour(cat.nomCategorie);
            return (
              <div key={cat.idCategorie} className="gt-card gt-kb-cat-card">
                <span className="gt-kb-cat-icon">
                  <Icon size={18} color="#5B4FE0" />
                </span>
                <div style={{ fontWeight: 600, fontSize: '13px', marginTop: '8px' }}>{cat.nomCategorie}</div>
                <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>
                  {compteParCategorie(cat.nomCategorie)} article{compteParCategorie(cat.nomCategorie) !== 1 ? 's' : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .gt-kb-title { color: #1F1B4E; }
        .gt-kb-btn-primary { background: #1F1B4E; color: white; }
        .gt-kb-btn-primary:hover { background: #14112E; }
        .gt-kb-btn-teal { background: #4FD1C5; color: #05332F; }
        .gt-kb-btn-teal:hover { background: #3BB9AD; }

        .gt-kb-search {
          display: flex; gap: 12px; margin: 18px 0 24px;
        }
        .gt-kb-search-input {
          flex: 1; display: flex; align-items: center; gap: 8px;
          background: white; border: 1px solid var(--border); border-radius: 8px;
          padding: 10px 14px;
        }
        .gt-kb-search-input input {
          flex: 1; border: none; outline: none; font-size: 14px; font-family: 'Inter', sans-serif;
        }

        .gt-kb-empty {
          background: #EEF0FC; border-radius: 16px; padding: 60px 20px;
          text-align: center; margin-bottom: 28px;
        }
        .gt-kb-empty-icon {
          width: 84px; height: 84px; border-radius: 50%;
          background: white; border: 1px solid #E0DEFA;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
        }
        .gt-kb-empty h3 { color: #1F1B4E; font-size: 18px; margin-bottom: 8px; }
        .gt-kb-empty p { color: #6B67A8; font-size: 13px; max-width: 420px; margin: 0 auto 20px; line-height: 1.5; }

        .gt-kb-section-label {
          font-size: 12px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.05em; color: var(--ink-muted); margin-bottom: 12px;
        }

        .gt-kb-cat-card { text-align: left; }
        .gt-kb-cat-icon {
          width: 34px; height: 34px; border-radius: 8px; background: #EEF0FC;
          display: flex; align-items: center; justify-content: center;
        }
        .gt-kb-cat-pill {
          display: inline-block; font-size: 11px; font-weight: 600;
          background: #EEF0FC; color: #4B3FCF; padding: 3px 9px; border-radius: 999px;
        }

        @media (max-width: 640px) {
          .gt-kb-search { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}

export default FicheList;