import { useEffect, useState } from 'react';
import { getMesNotifications, marquerCommeLu } from '../api/notificationApi';
import { getUtilisateurConnecte } from '../api/authApi';

const TYPE_CONFIG = {
  ESCALADE: { label: 'Escalade', bg: 'var(--red-soft)', color: 'var(--red)' },
  RAPPEL: { label: 'Rappel', bg: 'var(--amber-soft)', color: '#B4720F' },
  ASSIGNATION: { label: 'Assignation', bg: 'var(--blue-soft)', color: 'var(--blue)' },
  RESOLUTION: { label: 'Résolu', bg: 'var(--green-soft)', color: '#1B8A4A' },
};

function NotificationList() {
  const [notifications, setNotifications] = useState([]);
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(true);
  const utilisateur = getUtilisateurConnecte();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getMesNotifications(utilisateur.idUtilisateur);
      setNotifications(data);
    } catch (err) {
      console.error(err);
      setErreur('Impossible de charger les notifications');
    } finally {
      setLoading(false);
    }
  };

  const handleMarquerLu = async (id) => {
    try {
      await marquerCommeLu(id);
      setNotifications((prev) =>
        prev.map((n) => (n.idNotification === id ? { ...n, lu: true } : n))
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="gt-empty">Chargement...</div>;

  return (
    <div>
      <div className="gt-page-header">
        <div>
          <h1 style={{fontFamily: 'Inter',fontSize: '30px', marginBottom: '40px', color: '#02363a' }}>Notifications</h1>
          <p className="gt-page-subtitle">Rappels et alertes sur vos tickets</p>
        </div>
      </div>

      {erreur && <div className="gt-alert gt-alert-error">{erreur}</div>}

      {notifications.length === 0 ? (
        <div className="gt-card gt-empty">Aucune notification pour le moment.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {notifications.map((notif) => {
            const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.RAPPEL;
            
            return (
              <div
                key={notif.idNotification}
                className="gt-card"
                onClick={() => !notif.lu && handleMarquerLu(notif.idNotification)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: notif.lu ? 'default' : 'pointer',
                  borderLeft: notif.lu
                  ? '4px solid transparent'
                  : `4px solid ${(TYPE_CONFIG[notif.type] || {}).color || 'var(--slate)'}`,
                  opacity: notif.lu ? 0.6 : 1,
                }}
              >
                <div>
                  {(() => {
                    const conf = TYPE_CONFIG[notif.type] || { 
                      label: notif.type, 
                      bg: 'var(--slate-soft)', 
                      color: 'var(--ink-muted)' 
                    };
                    return (
                      <span style={{ 
                        display: 'inline-block', 
                        fontSize: '12px', 
                        fontWeight: 600, 
                        padding: '4px 10px', 
                        borderRadius: '999px', 
                        marginBottom: '6px', 
                        background: conf.bg, 
                        color: conf.color 
                      }}>
                        {conf.label}
                      </span>
                    );
                  })()}
                  
                  <p style={{ margin: '4px 0 0', fontSize: '14px' }}>{notif.message}</p>
                  <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {new Date(notif.dateEnvoi).toLocaleString('fr-FR')}
                  </p>
                </div>
                {!notif.lu && (
                  <span style={{ fontSize: '11px', color: 'var(--blue)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Marquer comme lu
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NotificationList;