import { useState } from "react";
import MapView from "../components/MapView";
import { MOCK_SITES, STATUTS_SITE, TYPES_SITE } from "../services/siteService";
import { SUBSTANCES, REGIONS } from "../services/permisService";

export default function Cartographie() {
  const [filters, setFilters] = useState({ region: "", substance: "", statut: "", type: "" });

  const resetFilters = () => setFilters({ region: "", substance: "", statut: "", type: "" });

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Cartographie Minière</h1>
          <p className="page-subtitle">Visualisation géographique des sites miniers en République de Guinée</p>
        </div>
        <div className="page-header-right">
          {activeFiltersCount > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
              Réinitialiser filtres ({activeFiltersCount})
            </button>
          )}
          <button className="btn btn-ghost btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
            Imprimer Carte
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar" style={{ marginBottom: 20 }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
          Filtrer par :
        </span>
        <select className="form-control" value={filters.region} onChange={e => setFilters({ ...filters, region: e.target.value })}>
          <option value="">Toutes les régions</option>
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
        <select className="form-control" value={filters.substance} onChange={e => setFilters({ ...filters, substance: e.target.value })}>
          <option value="">Toutes les substances</option>
          {SUBSTANCES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="form-control" value={filters.statut} onChange={e => setFilters({ ...filters, statut: e.target.value })}>
          <option value="">Tous les statuts</option>
          {STATUTS_SITE.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="form-control" value={filters.type} onChange={e => setFilters({ ...filters, type: e.target.value })}>
          <option value="">Tous les types</option>
          {TYPES_SITE.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>

      {/* Map */}
      <div className="card mb-20">
        <div className="card-header">
          <span className="card-title">Carte des Sites Miniers — Guinée</span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {MOCK_SITES.filter(s => {
              if (filters.region && s.region !== filters.region) return false;
              if (filters.substance && s.substance !== filters.substance) return false;
              if (filters.statut && s.statut !== filters.statut) return false;
              if (filters.type && s.type !== filters.type) return false;
              return true;
            }).length} site(s) affiché(s)
          </span>
        </div>
        <div className="card-body" style={{ padding: 16 }}>
          <MapView sites={MOCK_SITES} filters={filters} />
        </div>
      </div>

      {/* Sites list below map */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Liste des Sites</span>
        </div>
        <div className="table-wrapper" style={{ border: "none" }}>
          <table>
            <thead>
              <tr>
                <th>Site</th>
                <th>Région</th>
                <th>Substance</th>
                <th>Type</th>
                <th>Opérateur</th>
                <th>Coordonnées</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_SITES.filter(s => {
                if (filters.region && s.region !== filters.region) return false;
                if (filters.substance && s.substance !== filters.substance) return false;
                if (filters.statut && s.statut !== filters.statut) return false;
                if (filters.type && s.type !== filters.type) return false;
                return true;
              }).map(site => (
                <tr key={site.id}>
                  <td style={{ fontWeight: 600 }}>{site.nom}</td>
                  <td>{site.region}</td>
                  <td>{site.substance}</td>
                  <td>{site.type}</td>
                  <td>{site.operateur}</td>
                  <td style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>
                    {site.coordonnees.lat.toFixed(4)}, {site.coordonnees.lng.toFixed(4)}
                  </td>
                  <td>
                    <span className={`badge badge-${site.statut === "Actif" ? "actif" : site.statut === "Suspendu" ? "suspendu" : "ferme"}`}>
                      {site.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
