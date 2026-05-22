const STATUS_BADGE = {
  "Actif": "actif",
  "Suspendu": "suspendu",
  "Fermé": "ferme",
  "En cours": "encours",
  "Expiré": "expire",
};

export default function PermitTable({ permis, onEdit, onView, onClose }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>N° Permis</th>
            <th>Titulaire</th>
            <th>Type</th>
            <th>Substance</th>
            <th>Région</th>
            <th>Délivrance</th>
            <th>Expiration</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {permis.map((p) => (
            <tr key={p.id}>
              <td>
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 600 }}>
                  {p.numero}
                </span>
              </td>
              <td>{p.titulaire}</td>
              <td>{p.type}</td>
              <td>{p.substance}</td>
              <td>{p.region}</td>
              <td>{p.dateDelivrance}</td>
              <td style={{ color: p.statut === "Expiré" ? "var(--danger)" : undefined }}>
                {p.dateExpiration}
              </td>
              <td>
                <span className={`badge badge-${STATUS_BADGE[p.statut] || "encours"}`}>
                  {p.statut}
                </span>
              </td>
              <td>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => onView(p)} title="Voir">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button className="btn btn-outline btn-sm" onClick={() => onEdit(p)} title="Modifier">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  {p.statut === "Actif" && (
                    <button className="btn btn-danger btn-sm" onClick={() => onClose(p)} title="Clôturer">
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
                      </svg>
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
