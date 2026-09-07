import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUtilisateurs } from '../api/utilisateurApi';
import { Link } from 'react-router-dom';
import { getUtilisateurConnecte } from '../api/authApi';

function UtilisateurList() {
  const utilisateur = getUtilisateurConnecte();
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [filtreRole, setFiltreRole] = useState('');
  const [filtreDepartement, setFiltreDepartement] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUtilisateurs = async () => {
      try {
        const data = await getAllUtilisateurs();
        const trie = [...data].sort((a, b) =>
          a.nomUtlisateur.localeCompare(b.nomUtlisateur, 'fr', { sensitivity: 'base' })
        );
        setUtilisateurs(trie);
      } catch (err) {
        console.error(err);
        setErreur('Impossible de charger les utilisateurs');
      }
    };
    fetchUtilisateurs();
  }, []);

  const utilisateursFiltres = utilisateurs.filter((u) => {
    const matchRecherche =
      u.nomUtlisateur?.toLowerCase().includes(recherche.toLowerCase()) ||
      u.prenomUtilisateur?.toLowerCase().includes(recherche.toLowerCase()) ||
      u.emailUtilisateur?.toLowerCase().includes(recherche.toLowerCase());

    const matchRole =
      filtreRole === '' || u.role === filtreRole;

    const matchDepartement =
      filtreDepartement === '' || u.nomDepartement === filtreDepartement;

    return matchRecherche && matchRole && matchDepartement;
  });

  const roles = [...new Set(utilisateurs.map(u => u.role))];

  const departements = [
    ...new Set(utilisateurs.map(u => u.nomDepartement))
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{fontFamily: 'Inter',fontSize: '30px', marginBottom: '20px', color: '#02363a' }}>Utilisateurs</h1>
        {utilisateur?.role === 'RESPONSABLE_IT' && (
          <Link to="/utilisateurs/nouveau">
         <button style={{
            backgroundColor: '#02363a',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px'
          }}>+ Nouvel utilisateur</button>
        </Link>
        )}
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <div className="gt-filters">
        <div className="gt-filter-group">
          <input
            type="text"
            placeholder="🔍 Rechercher un utilisateur..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="gt-filter-input"
          />

          <select
            value={filtreRole}
            onChange={(e) => setFiltreRole(e.target.value)}
            className="gt-filter-select"
          >
            <option value="">Tous les rôles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <select
            value={filtreDepartement}
            onChange={(e) => setFiltreDepartement(e.target.value)}
            className="gt-filter-select"
          >
            <option value="">Tous les départements</option>
            {departements.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>
        </div>

        <div className="gt-filter-count">
          {utilisateursFiltres.length} utilisateur(s)
        </div>
      </div>

      <div className="gt-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Téléphone</th>
              <th>Département</th>
            </tr>
          </thead>
          <tbody>
            {utilisateursFiltres.map((u) => (
              <tr
                key={u.idUtlisateur}
                onClick={() => navigate(`/utilisateurs/${u.idUtlisateur}`)}
                style={{ cursor: 'pointer' }}
              >
                <td>{u.nomUtlisateur}</td>
                <td>{u.prenomUtilisateur}</td>
                <td>{u.emailUtilisateur}</td>
                <td>
                  <span className="gt-role-badge">
                    {u.role}
                  </span>
                </td>
                <td>{u.telUtilisateur}</td>
                <td>{u.nomDepartement}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UtilisateurList;