import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { changerMotDePasse } from '../api/utilisateurApi';
import { getUtilisateurConnecte, logout } from '../api/authApi';

function ChangerMotDePasse() {
  const [ancienMotDePasse, setAncienMotDePasse] = useState('');
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();
  const utilisateur = getUtilisateurConnecte();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    if (nouveauMotDePasse !== confirmation) {
      setErreur('Les mots de passe ne correspondent pas');
      return;
    }
    if (nouveauMotDePasse.length < 6) {
      setErreur('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      await changerMotDePasse(utilisateur.idUtilisateur, ancienMotDePasse, nouveauMotDePasse);
      logout();
      navigate('/');
    } catch (err) {
      console.error(err);
      setErreur(err.response?.data?.message || 'Erreur lors du changement de mot de passe');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-soft)' }}>
      <div className="gt-form-card">
        <h2 style={{ fontFamily: 'Inter', fontSize: '30px', marginBottom: '20px', color: '#02363a' }}>Changement de mot de passe requis</h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '14px', marginBottom: '20px' }}>
          Pour des raisons de sécurité, vous devez définir votre propre mot de passe avant de continuer.
        </p>

        {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

        <form onSubmit={handleSubmit}>
          <div className="gt-field">
            <label>Mot de passe temporaire</label>
            <input type="password" value={ancienMotDePasse} onChange={(e) => setAncienMotDePasse(e.target.value)} required />
          </div>
          <div className="gt-field">
            <label>Nouveau mot de passe</label>
            <input type="password" value={nouveauMotDePasse} onChange={(e) => setNouveauMotDePasse(e.target.value)} required />
          </div>
          <div className="gt-field">
            <label>Confirmer le nouveau mot de passe</label>
            <input type="password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} required />
          </div>

          <button type="submit" className="gt-btn gt-btn-primary gt-btn-block">
            Valider et se reconnecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangerMotDePasse;