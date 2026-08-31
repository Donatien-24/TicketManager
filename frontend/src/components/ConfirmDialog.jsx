function ConfirmDialog({ titre, message, onConfirmer, onAnnuler, texteConfirmer = 'Confirmer', danger = false }) {
  return (
    <div className="gt-modal-overlay" onClick={onAnnuler}>
      <div className="gt-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '380px' }}>
        <h3 style={{ margin: '0 0 10px' }}>{titre}</h3>
        <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '20px' }}>{message}</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onAnnuler} className="gt-btn gt-btn-secondary" style={{ flex: 1 }}>
            Annuler
          </button>
          <button
            onClick={onConfirmer}
            className={`gt-btn ${danger ? 'gt-btn-danger' : 'gt-btn-primary'}`}
            style={{ flex: 1 }}
          >
            {texteConfirmer}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;