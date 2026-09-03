import { Navigate, useLocation } from 'react-router-dom';
import { getUtilisateurConnecte } from '../api/authApi';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  const utilisateur = getUtilisateurConnecte();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Force le changement de mot de passe avant tout accès au reste de l'application
  if (utilisateur?.doitChangerMotDePasse && location.pathname !== '/changer-mot-de-passe') {
    return <Navigate to="/changer-mot-de-passe" replace />;
  }

  return children;
}

export default PrivateRoute;