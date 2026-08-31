import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus,
  ListChecks,
  BarChart3,
  BookOpen,
  LogOut,
  UserCheck,
} from 'lucide-react';
import { logout, getUtilisateurConnecte } from '../api/authApi';
import { Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { getMesNotifications } from '../api/notificationApi';
import { AlertTriangle } from 'lucide-react';

function Sidebar() {
  const navigate = useNavigate();
  const utilisateur = getUtilisateurConnecte();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { to: '/tickets/nouveau', label: 'Déclaration de ticket', icon: FilePlus },
    { to: '/tickets', label: 'Suivi des tickets', icon: ListChecks },
    { to: '/analyse', label: 'Analyse & répartition', icon: BarChart3 },
    { to: '/base-connaissances', label: 'Base de connaissances', icon: BookOpen },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/utilisateurs', label: 'Utilisateurs', icon: Users },
    { to: '/tickets/en-attente', label: 'Cas en attente', icon: AlertTriangle },
    ...(utilisateur?.role === 'RESPONSABLE_IT'
      ? [{ to: '/tickets/non-assignes', label: 'À assigner', icon: UserCheck }]
      : []),
  ];

  const [nbNonLues, setNbNonLues] = useState(0);

useEffect(() => {
  const fetchCount = async () => {
    try {
      const data = await getMesNotifications(utilisateur.idUtilisateur);
      setNbNonLues(data.filter((n) => !n.lu).length);
    } catch (err) {
      console.error(err);
    }
  };

  if (utilisateur) {
    fetchCount();
    const interval = setInterval(fetchCount, 30000); // rafraîchit toutes les 30s
    return () => clearInterval(interval);
  }
}, []);

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <h2 style={styles.title}>TicketManager</h2>
      </div>

      <nav style={styles.nav}>
        {menuItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              ...styles.navItem,
              backgroundColor: isActive ? '#1E2C4C' : 'transparent',
              borderLeft: isActive ? '3px solid #3B6FE0' : '3px solid transparent',
              justifyContent: 'space-between',
            })}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon size={18} />
              <span>{label}</span>
            </span>
            {to === '/notifications' && nbNonLues > 0 && (
              <span
                style={{
                  background: '#C0392B',
                  color: 'white',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 7px',
                }}
              >
                {nbNonLues}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={styles.footer}>
        {utilisateur && (
          <div style={styles.userInfo}>
            <div style={styles.avatar}>
              {utilisateur.nomUtlisateur?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={styles.userName}>{utilisateur.nomUtlisateur}</div>
              <div style={styles.userRole}>{utilisateur.role}</div>
            </div>
          </div>
        )}
        <button onClick={handleLogout} style={styles.logoutButton}>
          <LogOut size={16} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: '240px',
    height: '100vh',
    backgroundColor: '#1a2332',
    color: '#c7d0dd',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
  },
  header: {
    padding: '20px',
    borderBottom: '1px solid #2d3e50',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    color: 'white',
  },
  nav: {
    flex: 1,
    padding: '15px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 20px',
    color: '#c7d0dd',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'background-color 0.2s',
  },
  footer: {
    padding: '15px 20px',
    borderTop: '1px solid #2d3e50',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#4a9eff',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: 'white',
  },
  userRole: {
    fontSize: '11px',
    color: '#8a97a8',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    padding: '10px',
    backgroundColor: 'transparent',
    border: '1px solid #2d3e50',
    borderRadius: '6px',
    color: '#c7d0dd',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default Sidebar;