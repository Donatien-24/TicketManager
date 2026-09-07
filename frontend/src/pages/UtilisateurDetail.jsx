import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUtilisateurById, updateUtilisateur, deleteUtilisateur, getAllDepartements } from '../api/utilisateurApi';
import { useToast } from '../context/ToastContext';
import { getUtilisateurConnecte } from '../api/authApi';

function UtilisateurDetail() {
  const utilisateurConnecte = getUtilisateurConnecte();
  const estResponsable = utilisateurConnecte?.role === 'RESPONSABLE_IT';
  const { showToast } = useToast();
  const { id } = useParams();
  const navigate = useNavigate();

  const [utilisateur, setUtilisateur] = useState(null);
  const [departements, setDepartements] = useState([]);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState(false);

  const [role, setRole] = useState('');
  const [nomUtlisateur, setNomUtlisateur] = useState('');
  const [prenomUtilisateur, setPrenomUtilisateur] = useState('');
  const [emailUtilisateur, setEmailUtilisateur] = useState('');
  const [telUtilisateur, setTelUtilisateur] = useState('');
  const [idDepartement, setIdDepartement] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUtilisateurById(id);
        setUtilisateur(data);
        setRole(data.role);
        setNomUtlisateur(data.nomUtlisateur);
        setPrenomUtilisateur(data.prenomUtilisateur);
        setEmailUtilisateur(data.emailUtilisateur);
        setTelUtilisateur(data.telUtilisateur);

        const deps = await getAllDepartements();
        setDepartements(deps);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger cet utilisateur');
      }
    };
    fetchData();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setErreur('');
    setSucces(false);

    try {
      await updateUtilisateur(id, {
        role,
        nomUtlisateur,
        prenomUtilisateur,
        emailUtilisateur,
        telUtilisateur,
        idDepartement: idDepartement ? Number(idDepartement) : null,
      });
      showToast('Utilisateur mis à jour');
      setSucces(true);
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la mise à jour', 'error');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;

    try {
      await deleteUtilisateur(id);
      showToast('Utilisateur supprimé');
      navigate('/utilisateurs');
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la suppression', 'error');
    }
  };

  if (!utilisateur) return <div style={{ padding: '20px' }}>Chargement...</div>;

  return (
    <div className="gt-form-card">
      <h2 style={{ marginBottom: '30px', color: '#02363a' }}>Fiche utilisateur</h2>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}
      {succes && <p style={{ color: 'green' }}>Utilisateur mis à jour !</p>}

      <form onSubmit={handleUpdate}>
        <div style={{ marginBottom: '10px' }}>
          <label>Rôle</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable} 
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Nom</label>
          <input
            type="text"
            value={nomUtlisateur}
            onChange={(e) => setNomUtlisateur(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Prénom</label>
          <input
            type="text"
            value={prenomUtilisateur}
            onChange={(e) => setPrenomUtilisateur(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Email</label>
          <input
            type="email"
            value={emailUtilisateur}
            onChange={(e) => setEmailUtilisateur(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Téléphone</label>
          <input
            type="tel"
            value={telUtilisateur}
            onChange={(e) => setTelUtilisateur(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Département</label>
          <select
            value={idDepartement}
            onChange={(e) => setIdDepartement(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            disabled={!estResponsable}
          >
            <option value="">-- Ne pas changer --</option>
            {departements.map((dep) => (
              <option key={dep.idDepartement} value={dep.idDepartement}>
                {dep.nomDepartement}
              </option>
            ))}
          </select>
        </div>

        {estResponsable && (
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button type="submit" className="gt-btn gt-btn-primary" style={{ flex: 1 }}>
            Enregistrer
          </button>
          <button type="button" onClick={handleDelete} className="gt-btn gt-btn-danger" style={{ flex: 1 }}>
            Supprimer
          </button>
        </div>
      )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button
            type="button"
            onClick={() => navigate('/utilisateurs')}
            className="gt-btn gt-btn-secondary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Retour
          </button>
        </div>
      </form>
    </div>
  );
}

export default UtilisateurDetail;