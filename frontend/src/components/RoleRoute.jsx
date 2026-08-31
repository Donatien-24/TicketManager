import { Navigate } from 'react-router-dom';
import { getUtilisateurConnecte } from '../api/authApi';

function RoleRoute({ children, rolesAutorises }) {
  const utilisateur = getUtilisateurConnecte();

  if (!utilisateur || !rolesAutorises.includes(utilisateur.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default RoleRoute;