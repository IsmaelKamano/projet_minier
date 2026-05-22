import { useState } from "react";
import PermitTable from "../components/PermitTable";
import { MOCK_PERMIS, TYPES_PERMIS, SUBSTANCES, REGIONS, TYPES_DOCUMENTS } from "../services/permisService";

const EMPTY_PERMIS = {
  numero: "", titulaire: "", type: "", substance: "",
  region: "", dateDelivrance: "", dateExpiration: "",
  statut: "En cours", superficie: "", notes: "",
};

export default function Permis() {
  const [permis, setPermis] = useState(MOCK_PERMIS);
  const [filters, setFilters] = useState({ search: "", type: "", substance: "", region: "", statut: "" });
  const [modal, setModal] = useState(null); // "create" | "edit" | "view" | "close" | "doc"
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_PERMIS);
  const [activeTab, setActiveTab] = useState("liste");
  const [docForm, setDocForm] = useState({ type: "", nom: "", date: "" });

  const filtered = permis.filter((p) => {
    const q = filters.search.toLowerCase();
    if (q && !p.numero.toLowerCase().includes(q) && !p.titulaire.toLowerCase().includes(q)) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.substance && p.substance !== filters.substance) return false;
    if (filters.region && p.region !== filters.region) return false;
    if (filters.statut && p.statut !== filters.statut) return false;
    return true;
  });

  const openCreate = () => { setForm(EMPTY_PERMIS); setModal("create"); };
  const openEdit = (p) => { setSelected(p); setForm({ ...p }); setModal("edit"); };
  const openView = (p) => { setSelected(p); setModal("view"); };
  const openClose = (p) => { setSelected(p); setModal("close"); };
  const openDoc = (p) => { setSelected(p); setDocForm({ type: "", nom: "", date: "" }); setModal("doc"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleSave = () => {
    if (modal === "create") {
      setPermis([...permis, { ...form, id: Date.now(), documents: [] }]);
    } else {
      setPermis(permis.map((p) => p.id === selected.id ? { ...p, ...form } : p));
    }
    closeModal();
  };

  const handleClose = () => {
    setPermis(permis.map((p) => p.id === selected.id ? { ...p, statut: "Fermé" } : p));
    closeModal();
  };

  const handleAddDoc = () => {
    setPermis(permis.map((p) =>
      p.id === selected.id
        ? { ...p, documents: [...(p.documents || []), { ...docForm, id: Date.now() }] }
        : p
    ));
    closeModal();
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Permis Miniers</h1>
          <p className="page-subtitle">Gestion administrative des permis d'exploitation et de recherche</p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Exporter Excel
          </button>
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
            Imprimer
          </button>
          <button className="btn btn-accent" onClick={openCreate}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nouveau Permis
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["liste", "historique", "alertes"].map((t) => (
          <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "liste" ? "Liste des Permis" : t === "historique" ? "Historique" : "Alertes d'Expiration"}
          </button>
        ))}
      </div>

      {activeTab === "liste" && (
        <>
          {/* Filters */}
          <div className="filter-bar">
            <div className="search-input">
              <svg className="search-icon" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input className="form-control" placeholder="Rechercher N° ou titulaire..."
                value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
            </div>
            <select className="form-control" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
              <option value="">Tous types</option>
              {TYPES_PERMIS.map(t => <option key={t}>{t}</option>)}
            </select>
            <select className="form-control" value={filters.substance} onChange={(e) => setFilters({ ...filters, substance: e.target.value })}>
              <option value="">Toutes substances</option>
              {SUBSTANCES.map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="form-control" value={filters.region} onChange={(e) => setFilters({ ...filters, region: e.target.value })}>
              <option value="">Toutes régions</option>
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
            <select className="form-control" value={filters.statut} onChange={(e) => setFilters({ ...filters, statut: e.target.value })}>
              <option value="">Tous statuts</option>
              {["Actif", "En cours", "Suspendu", "Expiré", "Fermé"].map(s => <option key={s}>{s}</option>)}
            </select>
            <span style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
              {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <PermitTable permis={filtered} onEdit={openEdit} onView={openView} onClose={openClose} />
        </>
      )}

      {activeTab === "historique" && (
        <div className="card">
          <div className="card-header"><span className="card-title">Historique des Modifications</span></div>
          <div className="card-body">
            {[
              { date: "14/05/2025", agent: "Diallo Amadou", action: "Clôture", permis: "PM-2019-0031", details: "Permis clôturé pour expiration" },
              { date: "10/05/2025", agent: "Bah Fatoumata", action: "Modification", permis: "PM-2021-0047", details: "Superficie modifiée : 2200 → 2500 ha" },
              { date: "02/05/2025", agent: "Kouyaté Ibrahima", action: "Création", permis: "PR-2023-0044", details: "Nouveau permis de recherche créé" },
              { date: "28/04/2025", agent: "Sylla Mamadou", action: "Document ajouté", permis: "PM-2021-0047", details: "Arrêté N°2021-047.pdf joint" },
            ].map((h, i) => (
              <div key={i} style={{
                display: "flex", gap: 16, padding: "12px 0",
                borderBottom: "1px solid var(--border)",
              }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap", minWidth: 90 }}>{h.date}</div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: 700, fontSize: 12 }}>{h.agent}</span>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 8px" }}>→</span>
                  <span className={`badge badge-${h.action === "Clôture" ? "ferme" : h.action === "Création" ? "actif" : "encours"}`}>{h.action}</span>
                  <span style={{ fontSize: 12, color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", marginLeft: 8 }}>{h.permis}</span>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4 }}>{h.details}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "alertes" && (
        <div className="card">
          <div className="card-header"><span className="card-title">Permis à Renouveler</span></div>
          <div className="card-body" style={{ padding: 0 }}>
            {permis.filter(p => p.statut === "Actif" || p.statut === "Expiré").map(p => (
              <div key={p.id} className={`alert-item ${p.statut === "Expiré" ? "danger" : "warning"}`} style={{ margin: "0 16px 10px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{p.numero} — {p.titulaire}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                    {p.substance} · {p.region} · Expire le {p.dateExpiration}
                  </div>
                </div>
                <span className={`badge badge-${p.statut === "Expiré" ? "expire" : "suspendu"}`}>{p.statut}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL CRÉER / MODIFIER */}
      {(modal === "create" || modal === "edit") && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{modal === "create" ? "Nouveau Permis" : "Modifier Permis"}</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">N° Permis *</label>
                  <input className="form-control" value={form.numero} onChange={e => setForm({ ...form, numero: e.target.value })} placeholder="PM-AAAA-XXXX" />
                </div>
                <div className="form-group">
                  <label className="form-label">Titulaire *</label>
                  <input className="form-control" value={form.titulaire} onChange={e => setForm({ ...form, titulaire: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Type de Permis *</label>
                  <select className="form-control" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {TYPES_PERMIS.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Substance *</label>
                  <select className="form-control" value={form.substance} onChange={e => setForm({ ...form, substance: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {SUBSTANCES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Région *</label>
                  <select className="form-control" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {REGIONS.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Superficie</label>
                  <input className="form-control" value={form.superficie} onChange={e => setForm({ ...form, superficie: e.target.value })} placeholder="ex: 2500 ha" />
                </div>
                <div className="form-group">
                  <label className="form-label">Date de Délivrance *</label>
                  <input className="form-control" type="date" value={form.dateDelivrance} onChange={e => setForm({ ...form, dateDelivrance: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date d'Expiration *</label>
                  <input className="form-control" type="date" value={form.dateExpiration} onChange={e => setForm({ ...form, dateExpiration: e.target.value })} />
                </div>
                <div className="form-group full">
                  <label className="form-label">Statut</label>
                  <select className="form-control" value={form.statut} onChange={e => setForm({ ...form, statut: e.target.value })}>
                    {["Actif", "En cours", "Suspendu", "Expiré", "Fermé"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Notes</label>
                  <textarea className="form-control" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
              <button className="btn btn-accent" onClick={handleSave}>
                {modal === "create" ? "Créer le Permis" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL VOIR */}
      {modal === "view" && selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Détails Permis — {selected.numero}</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid" style={{ gap: "10px 24px" }}>
                {[
                  ["N° Permis", selected.numero], ["Titulaire", selected.titulaire],
                  ["Type", selected.type], ["Substance", selected.substance],
                  ["Région", selected.region], ["Superficie", selected.superficie],
                  ["Délivrance", selected.dateDelivrance], ["Expiration", selected.dateExpiration],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{value || "—"}</div>
                  </div>
                ))}
              </div>

              {selected.documents?.length > 0 && (
                <div style={{ marginTop: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 10 }}>Documents Associés</div>
                  {selected.documents.map(doc => (
                    <div key={doc.id} style={{
                      display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                      background: "var(--surface)", borderRadius: "var(--radius)", marginBottom: 6
                    }}>
                      <svg width="14" height="14" fill="none" stroke="var(--primary)" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                      </svg>
                      <span style={{ flex: 1, fontSize: 12 }}>{doc.nom}</span>
                      <span className={`badge badge-encours`}>{doc.type}</span>
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{doc.date}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => openDoc(selected)}>+ Ajouter Document</button>
              <button className="btn btn-outline" onClick={() => { closeModal(); openEdit(selected); }}>Modifier</button>
              <button className="btn btn-ghost" onClick={closeModal}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CLÔTURER */}
      {modal === "close" && selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title" style={{ color: "var(--danger)" }}>Clôturer Permis</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
                Vous êtes sur le point de clôturer le permis <strong>{selected.numero}</strong> ({selected.titulaire}).
                Cette action est irréversible.
              </p>
              <div className="form-group">
                <label className="form-label">Motif de clôture *</label>
                <textarea className="form-control" rows={3} placeholder="Indiquer le motif de clôture..." />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
              <button className="btn btn-danger" onClick={handleClose}>Confirmer la Clôture</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL AJOUTER DOCUMENT */}
      {modal === "doc" && selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Ajouter un Document</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label">Type de document *</label>
                <select className="form-control" value={docForm.type} onChange={e => setDocForm({ ...docForm, type: e.target.value })}>
                  <option value="">— Sélectionner —</option>
                  {TYPES_DOCUMENTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label">Nom du fichier</label>
                <input className="form-control" value={docForm.nom} onChange={e => setDocForm({ ...docForm, nom: e.target.value })} placeholder="ex: Arrêté_2025_012.pdf" />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-control" type="date" value={docForm.date} onChange={e => setDocForm({ ...docForm, date: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
              <button className="btn btn-accent" onClick={handleAddDoc}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
