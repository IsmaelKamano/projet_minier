import { useState } from "react";
import SiteCard from "../components/SiteCard";
import { MOCK_SITES, STATUTS_SITE, TYPES_SITE } from "../services/siteService";
import { SUBSTANCES, REGIONS } from "../services/permisService";

const EMPTY_SITE = {
  nom: "", region: "", prefecture: "", substance: "", type: "",
  operateur: "", statut: "Actif", superficie: "", profondeur: "",
  dateOuverture: "", notes: "",
};

export default function SitesMiniers() {
  const [sites, setSites] = useState(MOCK_SITES);
  const [filters, setFilters] = useState({ search: "", region: "", substance: "", statut: "", type: "" });
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_SITE);
  const [viewMode, setViewMode] = useState("table"); // "table" | "cards"
  const [activeTab, setActiveTab] = useState("sites");

  const filtered = sites.filter((s) => {
    const q = filters.search.toLowerCase();
    if (q && !s.nom.toLowerCase().includes(q) && !s.operateur.toLowerCase().includes(q)) return false;
    if (filters.region && s.region !== filters.region) return false;
    if (filters.substance && s.substance !== filters.substance) return false;
    if (filters.statut && s.statut !== filters.statut) return false;
    if (filters.type && s.type !== filters.type) return false;
    return true;
  });

  const openCreate = () => { setForm(EMPTY_SITE); setModal("create"); };
  const openEdit = (s) => { setSelected(s); setForm({ ...s }); setModal("edit"); };
  const openView = (s) => { setSelected(s); setModal("view"); };
  const openStatut = (s) => { setSelected(s); setModal("statut"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleSave = () => {
    if (modal === "create") {
      setSites([...sites, { ...form, id: Date.now(), mapX: 200, mapY: 200, valideTerrain: false }]);
    } else {
      setSites(sites.map(s => s.id === selected.id ? { ...s, ...form } : s));
    }
    closeModal();
  };

  const handleStatut = (statut) => {
    setSites(sites.map(s => s.id === selected.id ? { ...s, statut } : s));
    closeModal();
  };

  const handleValiderTerrain = (id) => {
    setSites(sites.map(s => s.id === id ? { ...s, valideTerrain: true, dernierControle: new Date().toLocaleDateString("fr-FR") } : s));
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Sites Miniers</h1>
          <p className="page-subtitle">Gestion et suivi des sites d'exploitation minière en Guinée</p>
        </div>
        <div className="page-header-right">
          <button
            className={`btn btn-ghost btn-sm`}
            onClick={() => setViewMode(viewMode === "table" ? "cards" : "table")}
          >
            {viewMode === "table" ? (
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
            ) : (
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
            )}
            {viewMode === "table" ? "Vue Cartes" : "Vue Liste"}
          </button>
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
            Imprimer Fiches
          </button>
          <button className="btn btn-accent" onClick={openCreate}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nouveau Site
          </button>
        </div>
      </div>

      <div className="tabs">
        {["sites", "validations"].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "sites" ? "Sites Miniers" : "Validations Terrain"}
          </button>
        ))}
      </div>

      {activeTab === "sites" && (
        <>
          <div className="filter-bar">
            <div className="search-input">
              <svg className="search-icon" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input className="form-control" placeholder="Nom du site ou opérateur..."
                value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} />
            </div>
            <select className="form-control" value={filters.region} onChange={e => setFilters({ ...filters, region: e.target.value })}>
              <option value="">Toutes régions</option>
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
            <select className="form-control" value={filters.substance} onChange={e => setFilters({ ...filters, substance: e.target.value })}>
              <option value="">Toutes substances</option>
              {SUBSTANCES.map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="form-control" value={filters.statut} onChange={e => setFilters({ ...filters, statut: e.target.value })}>
              <option value="">Tous statuts</option>
              {STATUTS_SITE.map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="form-control" value={filters.type} onChange={e => setFilters({ ...filters, type: e.target.value })}>
              <option value="">Tous types</option>
              {TYPES_SITE.map(t => <option key={t}>{t}</option>)}
            </select>
            <span style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
              {filtered.length} site{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {viewMode === "cards" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {filtered.map(site => (
                <SiteCard key={site.id} site={site} onEdit={openEdit} onView={openView} />
              ))}
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nom du Site</th>
                    <th>Région</th>
                    <th>Substance</th>
                    <th>Type</th>
                    <th>Opérateur</th>
                    <th>Superficie</th>
                    <th>Dernier Contrôle</th>
                    <th>Terrain</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(site => (
                    <tr key={site.id}>
                      <td style={{ fontWeight: 600 }}>{site.nom}</td>
                      <td>{site.region}</td>
                      <td>{site.substance}</td>
                      <td>{site.type}</td>
                      <td>{site.operateur}</td>
                      <td>{site.superficie}</td>
                      <td>{site.dernierControle}</td>
                      <td>
                        {site.valideTerrain
                          ? <span className="badge badge-actif">Validé</span>
                          : <span className="badge badge-expire">Non validé</span>
                        }
                      </td>
                      <td>
                        <span className={`badge badge-${site.statut === "Actif" ? "actif" : site.statut === "Suspendu" ? "suspendu" : "ferme"}`}>
                          {site.statut}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => openView(site)}>Voir</button>
                          <button className="btn btn-outline btn-sm" onClick={() => openEdit(site)}>
                            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button className="btn btn-ghost btn-sm" style={{ color: "var(--warning)" }} onClick={() => openStatut(site)}>
                            Statut
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {activeTab === "validations" && (
        <div>
          <div style={{ marginBottom: 16, padding: "12px 16px", background: "#fff8f0", borderRadius: "var(--radius)", borderLeft: "3px solid var(--warning)", fontSize: 13 }}>
            <strong>{sites.filter(s => !s.valideTerrain).length} site(s)</strong> nécessitent une validation terrain.
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Site</th><th>Région</th><th>Opérateur</th><th>Dernier Contrôle</th><th>Statut Terrain</th><th>Action</th></tr>
              </thead>
              <tbody>
                {sites.map(site => (
                  <tr key={site.id}>
                    <td style={{ fontWeight: 600 }}>{site.nom}</td>
                    <td>{site.region}</td>
                    <td>{site.operateur}</td>
                    <td>{site.dernierControle || "—"}</td>
                    <td>
                      {site.valideTerrain
                        ? <span className="badge badge-actif">Validé</span>
                        : <span className="badge badge-expire">Non validé</span>
                      }
                    </td>
                    <td>
                      {!site.valideTerrain && (
                        <button className="btn btn-accent btn-sm" onClick={() => handleValiderTerrain(site.id)}>
                          ✓ Valider
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL CRÉER / MODIFIER */}
      {(modal === "create" || modal === "edit") && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{modal === "create" ? "Nouveau Site Minier" : "Modifier Site"}</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Nom du Site *</label>
                  <input className="form-control" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Région *</label>
                  <select className="form-control" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {REGIONS.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Préfecture</label>
                  <input className="form-control" value={form.prefecture} onChange={e => setForm({ ...form, prefecture: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Substance *</label>
                  <select className="form-control" value={form.substance} onChange={e => setForm({ ...form, substance: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {SUBSTANCES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Type *</label>
                  <select className="form-control" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="">— Sélectionner —</option>
                    {TYPES_SITE.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Opérateur</label>
                  <input className="form-control" value={form.operateur} onChange={e => setForm({ ...form, operateur: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Statut</label>
                  <select className="form-control" value={form.statut} onChange={e => setForm({ ...form, statut: e.target.value })}>
                    {STATUTS_SITE.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Superficie</label>
                  <input className="form-control" value={form.superficie} onChange={e => setForm({ ...form, superficie: e.target.value })} placeholder="ex: 800 ha" />
                </div>
                <div className="form-group">
                  <label className="form-label">Profondeur</label>
                  <input className="form-control" value={form.profondeur} onChange={e => setForm({ ...form, profondeur: e.target.value })} placeholder="ex: 150m" />
                </div>
                <div className="form-group">
                  <label className="form-label">Date d'ouverture</label>
                  <input className="form-control" type="date" value={form.dateOuverture} onChange={e => setForm({ ...form, dateOuverture: e.target.value })} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
              <button className="btn btn-accent" onClick={handleSave}>
                {modal === "create" ? "Créer le Site" : "Enregistrer"}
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
              <span className="modal-title">{selected.nom}</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid" style={{ gap: "12px 24px" }}>
                {[
                  ["Région", selected.region], ["Préfecture", selected.prefecture],
                  ["Substance", selected.substance], ["Type", selected.type],
                  ["Opérateur", selected.operateur], ["Statut", selected.statut],
                  ["Superficie", selected.superficie], ["Profondeur", selected.profondeur],
                  ["Date Ouverture", selected.dateOuverture], ["Dernier Contrôle", selected.dernierControle],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 13 }}>{value || "—"}</div>
                  </div>
                ))}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 3 }}>Validation Terrain</div>
                  <span className={`badge badge-${selected.valideTerrain ? "actif" : "expire"}`}>
                    {selected.valideTerrain ? "Validé" : "Non validé"}
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => { closeModal(); openStatut(selected); }}>Changer Statut</button>
              <button className="btn btn-outline" onClick={() => { closeModal(); openEdit(selected); }}>Modifier</button>
              <button className="btn btn-ghost" onClick={closeModal}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CHANGER STATUT */}
      {modal === "statut" && selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Changer le Statut</span>
              <button className="btn-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 13, marginBottom: 16, color: "var(--text-secondary)" }}>
                Statut actuel de <strong>{selected.nom}</strong> :
                <span className={`badge badge-${selected.statut === "Actif" ? "actif" : selected.statut === "Suspendu" ? "suspendu" : "ferme"} ml`}
                  style={{ marginLeft: 8 }}>{selected.statut}</span>
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {STATUTS_SITE.filter(s => s !== selected.statut).map(statut => (
                  <button key={statut} className="btn btn-outline" style={{ justifyContent: "center" }}
                    onClick={() => handleStatut(statut)}>
                    Passer à : <strong style={{ marginLeft: 6 }}>{statut}</strong>
                  </button>
                ))}
              </div>
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Motif *</label>
                <textarea className="form-control" rows={2} placeholder="Motif du changement de statut..." />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
