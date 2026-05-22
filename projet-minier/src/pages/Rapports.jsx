import { useState } from "react";

const RAPPORTS = [
  { id: 1, titre: "Rapport Trimestriel Q1 2025", type: "Trimestriel", date: "31/03/2025", auteur: "Diallo Amadou", statut: "Finalisé", pages: 24 },
  { id: 2, titre: "Bilan Annuel Mines 2024", type: "Annuel", date: "15/01/2025", auteur: "Bah Fatoumata", statut: "Finalisé", pages: 68 },
  { id: 3, titre: "État des Permis Actifs — Mai 2025", type: "Mensuel", date: "01/05/2025", auteur: "Kouyaté Ibrahima", statut: "Brouillon", pages: 12 },
  { id: 4, titre: "Rapport d'Inspection Simandou", type: "Spécial", date: "18/04/2025", auteur: "Sylla Mamadou", statut: "Finalisé", pages: 32 },
  { id: 5, titre: "Statistiques Sites Actifs T1 2025", type: "Statistique", date: "05/04/2025", auteur: "Diallo Amadou", statut: "Finalisé", pages: 18 },
];

const STATS = [
  { label: "Total Permis", value: 6, sub: "Toutes catégories", color: "var(--primary)" },
  { label: "Permis Actifs", value: 3, sub: "En cours de validité", color: "var(--success)" },
  { label: "Sites Actifs", value: 3, sub: "Opérationnels", color: "var(--accent)" },
  { label: "Région Principale", value: "Boké", sub: "Plus forte concentration", color: "var(--info)" },
  { label: "Substance Dominante", value: "Bauxite", sub: "3 permis / 2 sites", color: "var(--warning)" },
  { label: "Rapports ce mois", value: 3, sub: "Dont 2 finalisés", color: "var(--primary-light)" },
];

export default function Rapports() {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type: "", periode: "", format: "PDF", titre: "" });
  const [activeTab, setActiveTab] = useState("rapports");

  const handleGenerate = () => {
    alert(`Rapport généré : ${form.titre || form.type} — Format ${form.format}`);
    setModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Rapports</h1>
          <p className="page-subtitle">Génération et gestion des rapports — Statistiques minières</p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Exporter Excel
          </button>
          <button className="btn btn-accent" onClick={() => setModal(true)}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Générer Rapport
          </button>
        </div>
      </div>

      <div className="tabs">
        {["rapports", "statistiques"].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "rapports" ? "Rapports" : "Statistiques Minières"}
          </button>
        ))}
      </div>

      {activeTab === "rapports" && (
        <>
          {/* Quick generate buttons */}
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {["Rapport Mensuel", "Rapport Permis", "Rapport Sites", "Rapport Alertes"].map(type => (
              <button key={type} className="btn btn-ghost btn-sm"
                onClick={() => { setForm({ ...form, type, titre: type }); setModal(true); }}>
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                </svg>
                {type}
              </button>
            ))}
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Titre</th><th>Type</th><th>Date</th><th>Auteur</th><th>Pages</th><th>Statut</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {RAPPORTS.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.titre}</td>
                    <td>
                      <span className="badge badge-encours">{r.type}</span>
                    </td>
                    <td>{r.date}</td>
                    <td>{r.auteur}</td>
                    <td>{r.pages}p.</td>
                    <td>
                      <span className={`badge badge-${r.statut === "Finalisé" ? "actif" : "suspendu"}`}>{r.statut}</span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-ghost btn-sm">
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                          </svg>
                          Voir
                        </button>
                        <button className="btn btn-outline btn-sm">
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                          PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === "statistiques" && (
        <>
          <div className="stats-grid">
            {STATS.map(s => (
              <div key={s.label} className="stat-card" style={{ borderLeft: `4px solid ${s.color}` }}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" style={{ color: s.color, fontSize: 28 }}>{s.value}</div>
                <div className="stat-meta">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Repartition visuelle */}
          <div className="section-grid">
            <div className="card">
              <div className="card-header"><span className="card-title">Permis par Région</span></div>
              <div className="card-body">
                {[
                  { region: "Boké", count: 2, total: 6 },
                  { region: "N'Zérékoré", count: 1, total: 6 },
                  { region: "Kindia", count: 1, total: 6 },
                  { region: "Kankan", count: 1, total: 6 },
                  { region: "Faranah", count: 1, total: 6 },
                ].map(item => (
                  <div key={item.region} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{item.region}</span>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.count} permis</span>
                    </div>
                    <div style={{ height: 8, background: "var(--surface-alt)", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 4,
                        width: `${(item.count / item.total) * 100}%`,
                        background: "var(--primary)"
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header"><span className="card-title">Sites par Substance</span></div>
              <div className="card-body">
                {[
                  { substance: "Bauxite", count: 2, color: "var(--accent)" },
                  { substance: "Fer", count: 1, color: "#6b7280" },
                  { substance: "Or", count: 1, color: "#f59e0b" },
                  { substance: "Diamant", count: 1, color: "#60a5fa" },
                  { substance: "Granite", count: 1, color: "#a78bfa" },
                ].map(item => (
                  <div key={item.substance} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{item.substance}</span>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.count} site(s)</span>
                    </div>
                    <div style={{ height: 8, background: "var(--surface-alt)", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 4,
                        width: `${(item.count / 6) * 100}%`,
                        background: item.color
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* MODAL GÉNÉRATION */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" style={{ maxWidth: 500 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Générer un Rapport</span>
              <button className="btn-close" onClick={() => setModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Type de Rapport *</label>
                  <select className="form-control" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {["Mensuel", "Trimestriel", "Annuel", "Rapport Permis", "Rapport Sites", "Rapport Alertes", "Statistiques", "Spécial"].map(t =>
                      <option key={t}>{t}</option>
                    )}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Titre personnalisé</label>
                  <input className="form-control" value={form.titre} onChange={e => setForm({ ...form, titre: e.target.value })} placeholder="ex: Bilan Annuel 2025..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Période</label>
                  <input className="form-control" type="month" value={form.periode} onChange={e => setForm({ ...form, periode: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Format d'export</label>
                  <select className="form-control" value={form.format} onChange={e => setForm({ ...form, format: e.target.value })}>
                    <option>PDF</option>
                    <option>Excel</option>
                    <option>PDF + Excel</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Annuler</button>
              <button className="btn btn-accent" onClick={handleGenerate}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
                </svg>
                Générer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
