import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFicheById, deleteFiche } from '../api/ficheApi';
import { useToast } from '../context/ToastContext';

function FicheDetail() {
  const { showToast } = useToast();
  const { id } = useParams();
  const navigate = useNavigate();
  const [fiche, setFiche] = useState(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const fetchFiche = async () => {
      try {
        const data = await getFicheById(id);
        setFiche(data);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger cette fiche');
      }
    };
    fetchFiche();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Supprimer cette fiche ?')) return;
    try {
      await deleteFiche(id);
      showToast('Fiche supprimée');
      navigate('/base-connaissances');
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la suppression', 'error');
    }
  };

  if (erreur) return <div className="gt-alert gt-alert-error">{erreur}</div>;
  if (!fiche) return <div className="gt-empty">Chargement...</div>;

  return (
    <div className="gt-form-card" style={{ maxWidth: '700px' }}>
      <span style={{ display: 'inline-block', fontSize: '11px', fontWeight: 600, background: '#EEF0FC', color: '#4B3FCF', padding: '3px 9px', borderRadius: '999px', marginBottom: '10px' }}>
        {fiche.nomCategorie}
      </span>
      <h2 style={{ color: '#1F1B4E' }}>{fiche.titre}</h2>
      <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '20px' }}>
        Par {fiche.nomAuteur} · {fiche.dateCreation}
      </p>

      <div style={{ whiteSpace: 'pre-wrap', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>
        {fiche.contenu}
      </div>

      {fiche.motsCles && (
        <p style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '20px' }}>
          Mots-clés : {fiche.motsCles}
        </p>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="button" onClick={() => navigate('/base-connaissances')} className="gt-btn gt-btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
          Retour
        </button>
        <button type="button" onClick={handleDelete} className="gt-btn gt-btn-danger" style={{ flex: 1, justifyContent: 'center' }}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default FicheDetail;