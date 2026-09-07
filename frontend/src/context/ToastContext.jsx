import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5500);
  }, []);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div style={styles.wrapper}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              ...styles.toast,
              borderLeft: `4px solid ${toast.type === 'error' ? '#C0392B' : '#22C55E'}`,
            }}
          >
            {toast.type === 'error' ? (
              <XCircle size={18} color="#C0392B" />
            ) : (
              <CheckCircle2 size={18} color="#22C55E" />
            )}
            <span style={styles.text}>{toast.message}</span>
            <button onClick={() => dismissToast(toast.id)} style={styles.closeBtn}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast doit être utilisé à l\'intérieur de ToastProvider');
  }
  return context;
}

const styles = {
  wrapper: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'white',
    borderRadius: '8px',
    padding: '12px 14px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    minWidth: '280px',
    maxWidth: '360px',
    animation: 'gt-toast-in 0.2s ease',
  },
  text: {
    flex: 1,
    fontSize: '13px',
    fontFamily: "'Inter', sans-serif",
    color: '#16202E',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#6B7686',
    padding: '2px',
    display: 'flex',
  },
};