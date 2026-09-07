import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, getAllDepartements } from '../api/utilisateurApi';
import { rolesPour } from '../utils/roles';
import { useToast } from '../context/ToastContext';

function UtilisateurCreate() {
  const { showToast } = useToast();
  const [role, setRole] = useState('');
  const [nomUtlisateur, setNomUtlisateur] = useState('');
  const [prenomUtilisateur, setPrenomUtilisateur] = useState('');
  const [emailUtilisateur, setEmailUtilisateur] = useState('');
  const [telUtilisateur, setTelUtilisateur] = useState('');
  const [idDepartement, setIdDepartement] = useState('');
  const [chargement, setChargement] = useState(false);

  const [departements, setDepartements] = useState([]);
  const [erreur, setErreur] = useState('');
  const [resultat, setResultat] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDepartements();
  }, []);

  const fetchDepartements = async () => {
    try {
      const data = await getAllDepartements();
      setDepartements(data);
    } catch (err) {
      console.error(err);
    }
  };

  const departementSelectionne = departements.find(
    (d) => String(d.idDepartement) === String(idDepartement)
  );
  const optionsRole = rolesPour(departementSelectionne?.nomDepartement);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setChargement(true);

    try {
      const res = await register({
        role,
        nomUtlisateur,
        prenomUtilisateur,
        emailUtilisateur,
        telUtilisateur,
        idDepartement: Number(idDepartement),
      });
      showToast('Utilisateur créé');
      setResultat(res);
    } catch (err) {
      console.error(err);
      showToast("Erreur lors de la création de l'utilisateur", 'error');
    } finally {
      setChargement(false);
    }
  };

  if (resultat) {
    return (
      <div className="gt-form-card">
        <h2 style={{ marginBottom: '30px', color: '#02363a' }}>Compte créé avec succès</h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '14px', marginBottom: '20px' }}>
          Un email contenant les identifiants de connexion a été envoyé à {resultat.utilisateur.emailUtilisateur}.
          {resultat.utilisateur.prenomUtilisateur} devra définir un nouveau mot de passe dès sa première connexion.
        </p>

        <button onClick={() => navigate('/utilisateurs')} className="gt-btn gt-btn-primary gt-btn-block">
          Terminer
        </button>
      </div>
    );
  }

  return (
    <div className="gt-form-card">
      <h2 style={{ marginBottom: '30px', color: '#02363a' }}>Nouvel utilisateur</h2>
      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <form onSubmit={handleSubmit}>
        <div className="gt-field">
          <label>Nom</label>
          <input type="text" value={nomUtlisateur} onChange={(e) => setNomUtlisateur(e.target.value)} required />
        </div>
        <div className="gt-field">
          <label>Prénom</label>
          <input type="text" value={prenomUtilisateur} onChange={(e) => setPrenomUtilisateur(e.target.value)} required />
        </div>
        <div className="gt-field">
          <label>Email</label>
          <input type="email" value={emailUtilisateur} onChange={(e) => setEmailUtilisateur(e.target.value)} required />
        </div>
        <div className="gt-field">
          <label>Téléphone</label>
          <input type="tel" value={telUtilisateur} onChange={(e) => setTelUtilisateur(e.target.value)} />
        </div>

        <div className="gt-field">
          <label htmlFor="gt-departement">Département</label>
          <select
            id="gt-departement"
            value={idDepartement}
            onChange={(e) => {
              setIdDepartement(e.target.value);
              setRole('');
            }}
            required
          >
            <option value="">-- Choisir --</option>
            {departements.map((dep) => (
              <option key={dep.idDepartement} value={dep.idDepartement}>
                {dep.nomDepartement}
              </option>
            ))}
          </select>
        </div>

        <div className="gt-field">
          <label>Rôle</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required disabled={!idDepartement}>
            <option value="">{idDepartement ? '-- Choisir --' : 'Choisissez d\'abord un département'}</option>
            {optionsRole.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="gt-btn gt-btn-primary gt-btn-block" disabled={chargement}>
          {chargement ? 'Création en cours...' : 'Créer le compte'}
        </button>
      </form>
    </div>
  );
}

export default UtilisateurCreate;