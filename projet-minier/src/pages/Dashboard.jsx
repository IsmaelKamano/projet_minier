import DashboardCard from "../components/DashboardCard";
import { MOCK_PERMIS } from "../services/permisService";
import { MOCK_SITES } from "../services/siteService";

const permisActifs = MOCK_PERMIS.filter(p => p.statut === "Actif").length;
const sitesActifs = MOCK_SITES.filter(s => s.statut === "Actif").length;
const permisExpirant = MOCK_PERMIS.filter(p => {
  if (p.statut !== "Actif") return false;
  const [d, m, y] = p.dateExpiration.split("/");
  const exp = new Date(+y, +m - 1, +d);
  const now = new Date();
  const diff = (exp - now) / (1000 * 60 * 60 * 24);
  return diff < 90 && diff >= 0;
}).length;

const ALERTES = [
  { id: 1, type: "warning", message: "Permis PM-2022-0112 expire dans 32 jours (GUINÉE BAUXITE CO.)", date: "Aujourd'hui" },
  { id: 2, type: "warning", message: "Permis PM-2020-0076 expire dans 67 jours (CBK RESOURCES)", date: "Aujourd'hui" },
  { id: 3, type: "danger", message: "Permis PM-2019-0031 expiré depuis le 09/01/2024 (SEMAFO)", date: "Il y a 16 mois" },
  { id: 4, type: "warning", message: "Dernière validation terrain manquante — Site Carrière Kindia", date: "Il y a 2 jours" },
  { id: 5, type: "warning", message: "Zone Diamantifère Macenta — validation terrain requise", date: "Il y a 5 jours" },
];

const ACTIVITES = [
  { agent: "Kouyaté Ibrahima", action: "Création permis PM-2023-0044", date: "Il y a 2h" },
  { agent: "Bah Fatoumata", action: "Modification Site Sangarédi Nord", date: "Il y a 4h" },
  { agent: "Diallo Amadou", action: "Clôture permis PM-2019-0031", date: "Hier" },
  { agent: "Sylla Mamadou", action: "Ajout document — Arrêté N°2021-047", date: "Hier" },
  { agent: "Kouyaté Ibrahima", action: "Statut modifié — Site Or Mandiana (Suspendu)", date: "Il y a 3 jours" },
];

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Tableau de Bord</h1>
          <p className="page-subtitle">Vue d'ensemble — Administration Centrale / Direction des Mines</p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Exporter
          </button>
          <button className="btn btn-accent btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            Actualiser
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="stats-grid">
        <DashboardCard label="Permis Actifs" value={permisActifs} meta="Permis en cours de validité" variant="primary" />
        <DashboardCard label="Sites Miniers" value={MOCK_SITES.length} meta={`${sitesActifs} actifs sur ${MOCK_SITES.length}`} variant="accent" />
        <DashboardCard label="Expirant (90j)" value={permisExpirant} meta="Nécessitent renouvellement" variant="warning" />
        <DashboardCard label="Agents Actifs" value="12" meta="8 en activité ce mois" variant="info" />
        <DashboardCard label="Rapports Générés" value="34" meta="Ce trimestre" variant="success" />
        <DashboardCard label="Alertes" value={ALERTES.length} meta="En attente de traitement" variant="danger" />
      </div>

      <div className="section-grid">
        {/* Alertes */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Alertes d'Expiration</span>
            <span className="badge badge-expire" style={{ fontSize: 11 }}>{ALERTES.length} alertes</span>
          </div>
          <div className="card-body" style={{ padding: "16px" }}>
            {ALERTES.map((a) => (
              <div key={a.id} className={`alert-item ${a.type}`}>
                <svg width="14" height="14" fill="none" stroke={a.type === "danger" ? "var(--danger)" : "var(--warning)"} strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: 1 }}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{a.message}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>{a.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activités récentes */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Activités Récentes</span>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {ACTIVITES.map((a, i) => (
              <div key={i} style={{
                padding: "12px 20px", borderBottom: i < ACTIVITES.length - 1 ? "1px solid var(--border)" : "none",
                display: "flex", flexDirection: "column", gap: 2
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)" }}>{a.agent}</span>
                  <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{a.date}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{a.action}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Répartition par substance */}
      <div className="card mb-20">
        <div className="card-header">
          <span className="card-title">Répartition des Permis par Substance</span>
        </div>
        <div className="card-body">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { substance: "Bauxite", count: 2, color: "#c9a84c" },
              { substance: "Or", count: 2, color: "#f59e0b" },
              { substance: "Fer", count: 1, color: "#6b7280" },
              { substance: "Diamant", count: 1, color: "#60a5fa" },
            ].map((item) => (
              <div key={item.substance} style={{
                flex: 1, minWidth: 120,
                padding: "14px 16px", background: "var(--surface)",
                borderRadius: "var(--radius)", borderLeft: `4px solid ${item.color}`,
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{item.substance}</span>
                <span style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: 24, fontWeight: 800, color: item.color
                }}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
