import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createFiche } from '../api/ficheApi';
import { getAllCategories } from '../api/categorieApi';
import { getUtilisateurConnecte } from '../api/authApi';
import { useToast } from '../context/ToastContext';

function FicheCreate() {
  const { showToast } = useToast();
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [motsCles, setMotsCles] = useState('');
  const [idCategorie, setIdCategorie] = useState('');
  const [categories, setCategories] = useState([]);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();
  const utilisateur = getUtilisateurConnecte();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await createFiche({
        titre,
        contenu,
        motsCles,
        idCategorie: Number(idCategorie),
        idAuteur: utilisateur.idUtilisateur,
      });
      showToast('Fiche créée avec succès');
      navigate('/base-connaissances');
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setErreur(Object.values(err.response.data.errors).join(', '));
      } else {
        setErreur('Erreur lors de la création de la fiche');
      }
    }
  };

  return (
    <div className="gt-form-card">
      <h2 style={{ color: '#1F1B4E' }}>Nouvelle fiche de procédure</h2>
      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      <form onSubmit={handleSubmit}>
        <div className="gt-field">
          <label>Titre</label>
          <input type="text" value={titre} onChange={(e) => setTitre(e.target.value)} required />
        </div>

        <div className="gt-field">
          <label>Catégorie</label>
          <select value={idCategorie} onChange={(e) => setIdCategorie(e.target.value)} required>
            <option value="">-- Choisir --</option>
            {categories.map((cat) => (
              <option key={cat.idCategorie} value={cat.idCategorie}>{cat.nomCategorie}</option>
            ))}
          </select>
        </div>

        <div className="gt-field">
          <label>Mots-clés (séparés par des virgules)</label>
          <input
            type="text"
            placeholder="ex: wifi, réseau, connexion"
            value={motsCles}
            onChange={(e) => setMotsCles(e.target.value)}
          />
        </div>

        <div className="gt-field">
          <label>Contenu de la procédure</label>
          <textarea rows={8} value={contenu} onChange={(e) => setContenu(e.target.value)} required />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" onClick={() => navigate('/base-connaissances')} className="gt-btn gt-btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            Créer la fiche
          </button>
          <button type="button" onClick={() => navigate('/base-connaissances')} className="gt-btn gt-btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

export default FicheCreate;