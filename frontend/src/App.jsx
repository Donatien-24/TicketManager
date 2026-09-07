import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import TicketList from './pages/TicketList';
import TicketCreate from './pages/TicketCreate';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard';
import TicketDetail from './pages/TicketDetail';
import UtilisateurList from './pages/UtilisateurList';
import UtilisateurDetail from './pages/UtilisateurDetail';
import UtilisateurCreate from './pages/UtilisateurCreate';
import NotificationList from './pages/NotificationList';
import TicketsNonAssignes from './pages/TicketsNonAssignes';
import RoleRoute from './components/RoleRoute';
import Analyse from './pages/Analyse';
import FicheList from './pages/FicheList';
import FicheDetail from './pages/FicheDetail';
import FicheCreate from './pages/FicheCreate';
import ChangerMotDePasse from './pages/ChangerMotDePasse';
import TicketsEnAttente from './pages/TicketsEnAttente';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Routes publiques, sans sidebar */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Routes privées, avec sidebar */}
          <Route
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route path="/tickets" element={<TicketList />} />
            <Route path="/tickets/nouveau" element={<TicketCreate />} />
            <Route path="/tickets/:id" element={<TicketDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route 
              path="/utilisateurs" 
              element={
               <UtilisateurList />
              } 
            />
            <Route 
              path="/utilisateurs/:id" 
              element={
                <UtilisateurDetail />
              } 
            />
            <Route 
              path="/utilisateurs/nouveau" 
              element={
                <RoleRoute rolesAutorises={['RESPONSABLE_IT']}>
                  <UtilisateurCreate />
                </RoleRoute>
              } 
            />
            <Route path="/notifications" element={<NotificationList />} />
            <Route
              path="/tickets/non-assignes"
              element={
                <RoleRoute rolesAutorises={['RESPONSABLE_IT']}>
                  <TicketsNonAssignes />
                </RoleRoute>
              }
            />
            <Route path="/analyse" element={<Analyse />} />
            <Route path="/base-connaissances" element={<FicheList />} />
            <Route path="/base-connaissances/nouvelle" element={<FicheCreate />} />
            <Route path="/base-connaissances/:id" element={<FicheDetail />} />
            <Route
              path="/changer-mot-de-passe"
              element={
                <PrivateRoute>
                  <ChangerMotDePasse />
                </PrivateRoute>
              }
            />
            <Route path="/tickets/en-attente" element={<TicketsEnAttente />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
    
  );
}

export default App;