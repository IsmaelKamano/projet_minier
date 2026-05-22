import { useState } from "react";

const MOCK_USERS = [
  { id: 1, nom: "Diallo Amadou", email: "a.diallo@mines.gov.gn", role: "Administrateur Central", region: "National", statut: "Actif", dernierAcces: "Aujourd'hui 09:42", actions: 142 },
  { id: 2, nom: "Bah Fatoumata", email: "f.bah@mines.gov.gn", role: "Agent Terrain", region: "Boké", statut: "Actif", dernierAcces: "Aujourd'hui 08:15", actions: 87 },
  { id: 3, nom: "Kouyaté Ibrahima", email: "i.kouyate@mines.gov.gn", role: "Inspecteur", region: "Kankan", statut: "Actif", dernierAcces: "Hier 17:30", actions: 63 },
  { id: 4, nom: "Sylla Mamadou", email: "m.sylla@mines.gov.gn", role: "Agent Terrain", region: "N'Zérékoré", statut: "Actif", dernierAcces: "Hier 14:20", actions: 54 },
  { id: 5, nom: "Camara Aissatou", email: "a.camara@mines.gov.gn", role: "Analyste", region: "Kindia", statut: "Inactif", dernierAcces: "Il y a 12 jours", actions: 28 },
  { id: 6, nom: "Touré Oumar", email: "o.toure@mines.gov.gn", role: "Inspecteur", region: "Faranah", statut: "Actif", dernierAcces: "Il y a 2 jours", actions: 41 },
];

const ROLES = ["Administrateur Central", "Inspecteur", "Agent Terrain", "Analyste", "Lecteur"];
const REGIONS_NAT = ["National", "Boké", "Kindia", "Mamou", "Labé", "Faranah", "Kankan", "N'Zérékoré"];

const LOGS = [
  { agent: "Diallo Amadou", action: "Connexion système", date: "Aujourd'hui 09:42", ip: "196.224.x.x" },
  { agent: "Bah Fatoumata", action: "Modification site — Sangarédi Nord", date: "Aujourd'hui 08:15", ip: "41.83.x.x" },
  { agent: "Kouyaté Ibrahima", action: "Création permis — PR-2023-0044", date: "Hier 17:30", ip: "196.224.x.x" },
  { agent: "Sylla Mamadou", action: "Ajout document permis PM-2021-0047", date: "Hier 14:20", ip: "41.83.x.x" },
  { agent: "Diallo Amadou", action: "Export PDF — Rapport Q1 2025", date: "Hier 11:05", ip: "196.224.x.x" },
  { agent: "Touré Oumar", action: "Consultation site — Mandiana", date: "Il y a 2 jours", ip: "41.83.x.x" },
];

export default function Utilisateurs() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("agents");
  const [form, setForm] = useState({ nom: "", email: "", role: "", region: "", statut: "Actif" });
  const [filterRole, setFilterRole] = useState("");

  const filtered = users.filter(u => !filterRole || u.role === filterRole);

  const openCreate = () => { setForm({ nom: "", email: "", role: "", region: "", statut: "Actif" }); setModal("create"); };
  const openEdit = (u) => { setSelected(u); setForm({ ...u }); setModal("edit"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleSave = () => {
    if (modal === "create") {
      setUsers([...users, { ...form, id: Date.now(), dernierAcces: "Jamais", actions: 0 }]);
    } else {
      setUsers(users.map(u => u.id === selected.id ? { ...u, ...form } : u));
    }
    closeModal();
  };

  const toggleStatut = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, statut: u.statut === "Actif" ? "Inactif" : "Actif" } : u));
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Utilisateurs & Supervision</h1>
          <p className="page-subtitle">Contrôle des accès, activités des agents et journaux système</p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Exporter
          </button>
          <button className="btn btn-accent" onClick={openCreate}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nouvel Agent
          </button>
        </div>
      </div>

      <div className="tabs">
        {["agents", "logs", "stats"].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "agents" ? "Agents" : t === "logs" ? "Journal d'Activité" : "Statistiques"}
          </button>
        ))}
      </div>

      {activeTab === "agents" && (
        <>
          <div className="filter-bar">
            <select className="form-control" value={filterRole} onChange={e => setFilterRole(e.target.value)}>
              <option value="">Tous les rôles</option>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{filtered.length} agent(s)</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Région</th><th>Dernier Accès</th><th>Actions</th><th>Statut</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 30, height: 30, borderRadius: "50%",
                          background: u.statut === "Actif" ? "var(--primary)" : "var(--border)",
                          color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 700, flexShrink: 0,
                        }}>
                          {u.nom.split(" ").map(n => n[0]).join("").substring(0, 2)}
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{u.nom}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: "var(--text-secondary)" }}>{u.email}</td>
                    <td><span className="badge badge-encours">{u.role}</span></td>
                    <td>{u.region}</td>
                    <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{u.dernierAcces}</td>
                    <td style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12 }}>{u.actions}</td>
                    <td>
                      <span className={`badge badge-${u.statut === "Actif" ? "actif" : "ferme"}`}>{u.statut}</span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(u)}>
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button className={`btn btn-sm ${u.statut === "Actif" ? "btn-danger" : "btn-ghost"}`}
                          onClick={() => toggleStatut(u.id)} style={{ fontSize: 11 }}>
                          {u.statut === "Actif" ? "Désactiver" : "Activer"}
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

      {activeTab === "logs" && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Journal d'Activité</span>
            <button className="btn btn-ghost btn-sm">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Exporter logs
            </button>
          </div>
          <div style={{ padding: 0 }}>
            {LOGS.map((log, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: "12px 20px", borderBottom: "1px solid var(--border)",
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--success)", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: 700, fontSize: 12 }}>{log.agent}</span>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", marginLeft: 8 }}>{log.action}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace" }}>{log.ip}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{log.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "stats" && (
        <>
          <div className="stats-grid">
            <div className="stat-card primary">
              <div className="stat-label">Total Agents</div>
              <div className="stat-value">{users.length}</div>
              <div className="stat-meta">{users.filter(u => u.statut === "Actif").length} actifs</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Actions ce mois</div>
              <div className="stat-value">{users.reduce((s, u) => s + u.actions, 0)}</div>
              <div className="stat-meta">Toutes opérations</div>
            </div>
            <div className="stat-card accent">
              <div className="stat-label">Agent le + actif</div>
              <div className="stat-value" style={{ fontSize: 18 }}>D. Amadou</div>
              <div className="stat-meta">142 opérations</div>
            </div>
            <div className="stat-card info">
              <div className="stat-label">Rôles distincts</div>
              <div className="stat-value">{new Set(users.map(u => u.role)).size}</div>
              <div className="stat-meta">Niveaux d'accès</div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><span className="card-title">Activité par Agent</span></div>
            <div className="card-body">
              {[...users].sort((a, b) => b.actions - a.actions).map(u => (
                <div key={u.id} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{u.nom}</span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{u.actions} actions</span>
                  </div>
                  <div style={{ height: 8, background: "var(--surface-alt)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", borderRadius: 4,
                      width: `${(u.actions / 142) * 100}%`,
                      background: u.statut === "Actif" ? "var(--primary)" : "var(--border)"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* MODAL CRÉER / MODIFIER */}
      {(modal === "create" || modal === "edit") && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{modal === "create" ? "Nouvel Agent" : "Modifier Agent"}</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Nom complet *</label>
                  <input className="form-control" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Email *</label>
                  <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="prenom.nom@mines.gov.gn" />
                </div>
                <div className="form-group">
                  <label className="form-label">Rôle *</label>
                  <select className="form-control" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {ROLES.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Région</label>
                  <select className="form-control" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {REGIONS_NAT.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Statut</label>
                  <select className="form-control" value={form.statut} onChange={e => setForm({ ...form, statut: e.target.value })}>
                    <option>Actif</option>
                    <option>Inactif</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
              <button className="btn btn-accent" onClick={handleSave}>
                {modal === "create" ? "Créer" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
