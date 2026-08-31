import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, getAllDepartements } from '../api/utilisateurApi';
import { rolesPour } from '../utils/roles';

function Register() {
  const [role, setRole] = useState('');
  const [nomUtlisateur, setNomUtlisateur] = useState('');
  const [prenomUtilisateur, setPrenomUtilisateur] = useState('');
  const [emailUtilisateur, setEmailUtilisateur] = useState('');
  const [telUtilisateur, setTelUtilisateur] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [idDepartement, setIdDepartement] = useState('');

  const [departements, setDepartements] = useState([]);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState(false);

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

    try {
      await register({
        role,
        nomUtlisateur,
        prenomUtilisateur,
        emailUtilisateur,
        telUtilisateur,
        motDePasse,
        idDepartement: Number(idDepartement),
      });

      setSucces(true);
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        const messages = Object.values(err.response.data.errors).join(', ');
        setErreur(messages);
      } else {
        setErreur("Erreur lors de l'inscription");
      }
    }
  };

  return (
    <div className="gt-page">
      <aside className="gt-panel">
        <div className="gt-panel-top">
          <h2 className="gt-brand">TicketManager</h2>
          <p className="gt-tagline">Plateforme de gestion des tickets d'assistance informatique</p>
        </div>
        <p className="gt-panel-footer">Connexion sécurisée</p>
      </aside>

      <main className="gt-form-side">
        <div className="gt-form-box">
          <h1>Créer un compte</h1>
          <p className="gt-subtitle">Rejoignez l'équipe d'assistance</p>

          {erreur && <div className="gt-alert">{erreur}</div>}
          {succes && <div className="gt-success">Compte créé ! Redirection...</div>}

          <form onSubmit={handleSubmit}>
            <div className="gt-row">
              <div className="gt-field">
                <label htmlFor="gt-nom">Nom</label>
                <input
                  id="gt-nom"
                  type="text"
                  value={nomUtlisateur}
                  onChange={(e) => setNomUtlisateur(e.target.value)}
                  required
                />
              </div>

              <div className="gt-field">
                <label htmlFor="gt-prenom">Prénom</label>
                <input
                  id="gt-prenom"
                  type="text"
                  value={prenomUtilisateur}
                  onChange={(e) => setPrenomUtilisateur(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="gt-field">
              <label htmlFor="gt-email">Email</label>
              <input
                id="gt-email"
                type="email"
                value={emailUtilisateur}
                onChange={(e) => setEmailUtilisateur(e.target.value)}
                required
              />
            </div>

            <div className="gt-row">
              <div className="gt-field">
                <label htmlFor="gt-tel">Téléphone</label>
                <input
                  id="gt-tel"
                  type="tel"
                  value={telUtilisateur}
                  onChange={(e) => setTelUtilisateur(e.target.value)}
                />
              </div>

              <div className="gt-field">
                <label htmlFor="gt-password">Mot de passe</label>
                <input
                  id="gt-password"
                  type="password"
                  value={motDePasse}
                  onChange={(e) => setMotDePasse(e.target.value)}
                  required
                />
              </div>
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
              <label htmlFor="gt-role">Rôle</label>
              <select
                id="gt-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                disabled={!idDepartement}
              >
                <option value="">{idDepartement ? '-- Choisir --' : 'Choisissez d\'abord un département'}</option>
                {optionsRole.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="gt-btn">
              Créer mon compte
            </button>
          </form>

          <p className="gt-footer-link">
            Déjà un compte ? <Link to="/">Se connecter</Link>
          </p>
        </div>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');

        .gt-page {
          --navy-900: #0E1830;
          --navy-700: #1E2C4C;
          --blue: #3B6FE0;
          --blue-hover: #2F5BC4;
          --bg-soft: #F5F7FB;
          --ink: #16202E;
          --ink-muted: #6B7686;
          --border: #E2E6EF;
          --red: #C0392B;
          --green: #22C55E;

          min-height: 100vh;
          display: flex;
          font-family: 'Inter', sans-serif;
          color: var(--ink);
        }

        .gt-panel {
          flex: 0 0 42%;
          min-height: 100vh;
          background: linear-gradient(160deg, var(--navy-900), var(--navy-700));
          background-image:
            radial-gradient(circle at 15% 20%, rgba(255,255,255,0.06), transparent 55%),
            linear-gradient(160deg, var(--navy-900), var(--navy-700));
          color: white;
          padding: 48px 44px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .gt-brand {
          font-family: 'Manrope', sans-serif;
          font-weight: 800;
          font-size: 28px;
          margin: 0 0 12px;
        }

        .gt-tagline {
          font-size: 14px;
          line-height: 1.5;
          color: rgba(255,255,255,0.65);
          margin: 0;
          max-width: 280px;
        }

        .gt-panel-footer {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
          margin: 0;
        }

        .gt-form-side {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-soft);
          padding: 40px 24px;
          box-sizing: border-box;
        }

        .gt-form-box {
          width: 100%;
          max-width: 420px;
        }

        .gt-form-box h1 {
          font-family: 'Manrope', sans-serif;
          font-weight: 800;
          font-size: 28px;
          margin: 0 0 6px;
        }

        .gt-subtitle {
          font-size: 14px;
          color: var(--ink-muted);
          margin: 0 0 24px;
        }

        .gt-alert {
          background: #FDEDEC;
          border: 1px solid var(--red);
          color: var(--red);
          font-size: 13px;
          padding: 10px 12px;
          border-radius: 8px;
          margin-bottom: 18px;
        }

        .gt-success {
          background: #EAFBF1;
          border: 1px solid var(--green);
          color: #1B8A4A;
          font-size: 13px;
          padding: 10px 12px;
          border-radius: 8px;
          margin-bottom: 18px;
        }

        .gt-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .gt-field { margin-bottom: 16px; }

        .gt-field label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--ink-muted);
          margin-bottom: 6px;
        }

        .gt-field input,
        .gt-field select {
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 11px 14px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: var(--ink);
          background: white;
          box-sizing: border-box;
        }

        .gt-field input:focus,
        .gt-field select:focus {
          outline: none;
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(59,111,224,0.15);
        }

        .gt-btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 8px;
          background: var(--blue);
          color: white;
          font-family: 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          margin-top: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gt-btn:hover { background: var(--blue-hover); }
        .gt-btn:focus-visible {
          outline: 2px solid var(--navy-700);
          outline-offset: 2px;
        }

        .gt-footer-link {
          text-align: center;
          font-size: 13px;
          color: var(--ink-muted);
          margin: 20px 0 0;
        }
        .gt-footer-link a {
          color: var(--blue);
          font-weight: 600;
          text-decoration: none;
        }
        .gt-footer-link a:hover { text-decoration: underline; }

        @media (max-width: 860px) {
          .gt-page { flex-direction: column; }
          .gt-panel {
            flex: none;
            min-height: auto;
            padding: 32px 28px;
          }
          .gt-panel-footer { display: none; }
          .gt-form-side { padding: 32px 20px 40px; }
        }

        @media (max-width: 480px) {
          .gt-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

export default Register;