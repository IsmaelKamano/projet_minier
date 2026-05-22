export default function Navbar({ onMenuToggle }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <button className="btn-menu" onClick={onMenuToggle} title="Menu">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div className="logo-box">GM</div>
        <div className="brand-text">
          <span className="brand-title">GENDÉLATE</span>
          <span className="brand-sub">Système de Gestion Minière</span>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-alerts" title="Alertes">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="alert-badge">5</span>
        </div>

        <div className="navbar-user">
          <div className="avatar">DA</div>
          <div className="user-info">
            <div className="user-name">Diallo Amadou</div>
            <div className="user-role">Administrateur Central</div>
          </div>
        </div>
      </div>
    </nav>
  );
}
