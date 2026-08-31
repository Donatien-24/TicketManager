import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setErreur('');
  try {
    const data = await login(email, password);
    if (data.doitChangerMotDePasse) {
      navigate('/changer-mot-de-passe');
    } else {
      navigate('/dashboard');
    }
  } catch (err) {
    console.error(err);
    setErreur('Email ou mot de passe incorrect');
  }
};

  return (
    <div className="gt-page">
      <aside className="gt-panel">
        <div className="gt-panel-top">
          <h2 className="gt-brand">TicketManager</h2>
          <p className="gt-tagline">Plateforme de gestion des tickets dans une entreprise</p>
        </div>

        <p className="gt-panel-footer">Connexion sécurisée</p>
      </aside>

      <main className="gt-form-side">
        <div className="gt-form-box">
          <h1 style={{ marginBottom: '30px', color: '#02363a' }}>Connexion</h1>

          {erreur && <div className="gt-alert">{erreur}</div>}

          <form onSubmit={handleSubmit}>
            <div className="gt-field">
              <label htmlFor="gt-email">Email</label>
              <input
                id="gt-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="gt-field">
              <label htmlFor="gt-password">Mot de passe</label>
              <input
                id="gt-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="gt-btn">
              Se connecter
            </button>
          </form>

          <p className="gt-footer-link">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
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
          padding: 24px;
          box-sizing: border-box;
        }

        .gt-form-box {
          width: 100%;
          max-width: 380px;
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

        .gt-field { margin-bottom: 18px; }

        .gt-field label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--ink-muted);
          margin-bottom: 6px;
        }

        .gt-field input {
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

        .gt-field input:focus {
          outline: none;
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(59,111,224,0.15);
        }
        .gt-field input:focus-visible {
          outline: 2px solid var(--blue);
          outline-offset: 1px;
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
        }

        @media (prefers-reduced-motion: no-preference) {
          .gt-btn { transition: background-color 0.15s ease; }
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
      `}</style>
    </div>
  );
}

export default Login;