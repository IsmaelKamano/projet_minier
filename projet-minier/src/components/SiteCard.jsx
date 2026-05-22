const STATUS_BADGE = {
  "Actif": "actif", "Suspendu": "suspendu", "Fermé": "ferme"
};

export default function SiteCard({ site, onEdit, onView }) {
  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <div style={{
        background: "var(--primary)", padding: "14px 16px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderRadius: "var(--radius) var(--radius) 0 0"
      }}>
        <span style={{
          fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700,
          fontSize: 14, letterSpacing: 1, color: "#fff", textTransform: "uppercase"
        }}>
          {site.nom}
        </span>
        <span className={`badge badge-${STATUS_BADGE[site.statut] || "encours"}`}>{site.statut}</span>
      </div>

      <div className="card-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 2 }}>Région</div>
          <div style={{ fontSize: 13 }}>{site.region}</div>
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 2 }}>Substance</div>
          <div style={{ fontSize: 13 }}>{site.substance}</div>
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 2 }}>Type</div>
          <div style={{ fontSize: 13 }}>{site.type}</div>
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 2 }}>Opérateur</div>
          <div style={{ fontSize: 13 }}>{site.operateur}</div>
        </div>
      </div>

      <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => onView(site)} style={{ flex: 1 }}>Consulter</button>
        <button className="btn btn-outline btn-sm" onClick={() => onEdit(site)} style={{ flex: 1 }}>Modifier</button>
      </div>
    </div>
  );
}
