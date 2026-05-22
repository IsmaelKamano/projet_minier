import { useState } from "react";

// Simplified SVG representation of Guinea's regions
const REGIONS = [
  { id: "conakry", label: "Conakry", x: 88, y: 198, w: 18, h: 18 },
  { id: "kindia", label: "Kindia", x: 105, y: 175, w: 60, h: 55 },
  { id: "boke", label: "Boké", x: 60, y: 110, w: 75, h: 65 },
  { id: "mamou", label: "Mamou", x: 140, y: 140, w: 65, h: 70 },
  { id: "labe", label: "Labé", x: 140, y: 100, w: 70, h: 55 },
  { id: "faranah", label: "Faranah", x: 190, y: 160, w: 80, h: 70 },
  { id: "kankan", label: "Kankan", x: 240, y: 120, w: 90, h: 90 },
  { id: "nzerekore", label: "N'Zérékoré", x: 220, y: 220, w: 100, h: 90 },
];

export default function MapView({ sites = [], filters = {} }) {
  const [hoveredSite, setHoveredSite] = useState(null);

  const filteredSites = sites.filter((s) => {
    if (filters.region && filters.region !== "" && s.region !== filters.region) return false;
    if (filters.substance && filters.substance !== "" && s.substance !== filters.substance) return false;
    if (filters.statut && filters.statut !== "" && s.statut !== filters.statut) return false;
    if (filters.type && filters.type !== "" && s.type !== filters.type) return false;
    return true;
  });

  const getColor = (statut) => {
    if (statut === "Actif") return "#2d7a4f";
    if (statut === "Suspendu") return "#b85c00";
    if (statut === "Fermé") return "#c0392b";
    return "#1a6b9a";
  };

  return (
    <div style={{ position: "relative" }}>
      <svg
        viewBox="0 0 400 330"
        style={{ width: "100%", background: "#1a2744", borderRadius: "var(--radius)", display: "block" }}
      >
        {/* Background ocean */}
        <rect width="400" height="330" fill="#1a2744" />

        {/* Grid lines */}
        {[...Array(8)].map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 47} x2="400" y2={i * 47} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
        {[...Array(9)].map((_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="330" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}

        {/* Guinea land mass - simplified outline */}
        <path
          d="M 88 100 L 62 108 L 55 125 L 60 145 L 70 158 L 82 170 L 88 198 L 98 210 L 108 208 L 115 195 L 125 185 L 145 178 L 165 165 L 200 155 L 230 148 L 255 132 L 280 118 L 320 120 L 335 140 L 340 165 L 330 190 L 320 215 L 315 245 L 300 270 L 275 285 L 248 295 L 225 300 L 208 290 L 190 275 L 175 258 L 162 245 L 150 240 L 138 248 L 128 245 L 118 230 L 105 215 L 95 205 L 88 198 Z"
          fill="#243460"
          stroke="#3d5080"
          strokeWidth="1.5"
        />

        {/* Region labels */}
        {REGIONS.map((r) => (
          <text key={r.id} x={r.x + r.w / 2} y={r.y + r.h / 2}
            textAnchor="middle" dominantBaseline="middle"
            fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="Barlow Condensed, sans-serif"
            fontWeight="600" letterSpacing="0.5"
          >
            {r.label.toUpperCase()}
          </text>
        ))}

        {/* Site markers */}
        {filteredSites.map((site) => {
          const color = getColor(site.statut);
          const isHovered = hoveredSite?.id === site.id;
          return (
            <g key={site.id}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredSite(site)}
              onMouseLeave={() => setHoveredSite(null)}
            >
              {/* Pulse ring */}
              {site.statut === "Actif" && (
                <circle cx={site.mapX} cy={site.mapY} r={isHovered ? 14 : 10}
                  fill="none" stroke={color} strokeWidth="1" opacity="0.4"
                  style={{ transition: "r 0.2s" }}
                />
              )}
              <circle cx={site.mapX} cy={site.mapY} r={isHovered ? 7 : 5}
                fill={color} stroke="#fff" strokeWidth="1.5"
                style={{ transition: "r 0.15s" }}
              />
              <text x={site.mapX} y={site.mapY + 13}
                textAnchor="middle" fontSize="7"
                fill="rgba(255,255,255,0.7)"
                fontFamily="Barlow, sans-serif" fontWeight="600"
              >
                {site.nom.substring(0, 10)}
              </text>
            </g>
          );
        })}

        {/* Tooltip */}
        {hoveredSite && (
          <g>
            <rect
              x={Math.min(hoveredSite.mapX + 8, 280)} y={hoveredSite.mapY - 42}
              width="110" height="44" rx="3"
              fill="var(--primary-dark, #0f1829)" stroke="#c9a84c" strokeWidth="1"
            />
            <text x={Math.min(hoveredSite.mapX + 13, 285)} y={hoveredSite.mapY - 26}
              fill="#fff" fontSize="9" fontFamily="Barlow Condensed, sans-serif" fontWeight="700"
            >
              {hoveredSite.nom}
            </text>
            <text x={Math.min(hoveredSite.mapX + 13, 285)} y={hoveredSite.mapY - 15}
              fill="#a0aec0" fontSize="7.5" fontFamily="Barlow, sans-serif"
            >
              {hoveredSite.substance} · {hoveredSite.type}
            </text>
            <text x={Math.min(hoveredSite.mapX + 13, 285)} y={hoveredSite.mapY - 5}
              fill="#a0aec0" fontSize="7.5" fontFamily="Barlow, sans-serif"
            >
              {hoveredSite.region} · {hoveredSite.statut}
            </text>
          </g>
        )}

        {/* Legend */}
        <g transform="translate(10, 280)">
          {[
            { color: "#2d7a4f", label: "Actif" },
            { color: "#b85c00", label: "Suspendu" },
            { color: "#c0392b", label: "Fermé" },
          ].map((item, i) => (
            <g key={item.label} transform={`translate(${i * 72}, 0)`}>
              <circle cx="5" cy="5" r="4" fill={item.color} />
              <text x="13" y="9" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="Barlow, sans-serif">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        {/* Compass */}
        <g transform="translate(358, 20)">
          <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          <text x="12" y="8" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="Barlow Condensed, sans-serif" fontWeight="700">N</text>
          <line x1="12" y1="10" x2="12" y2="14" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        </g>
      </svg>

      {/* Stats overlay */}
      <div style={{
        position: "absolute", bottom: 16, right: 16,
        background: "rgba(15,24,41,0.85)", border: "1px solid rgba(201,168,76,0.4)",
        borderRadius: "var(--radius)", padding: "8px 14px",
        display: "flex", gap: 16,
      }}>
        {[
          { label: "Actifs", value: filteredSites.filter(s => s.statut === "Actif").length, color: "#2d7a4f" },
          { label: "Suspendus", value: filteredSites.filter(s => s.statut === "Suspendu").length, color: "#b85c00" },
          { label: "Fermés", value: filteredSites.filter(s => s.statut === "Fermé").length, color: "#c0392b" },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Barlow Condensed", fontSize: 20, fontWeight: 800, color: stat.color }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", letterSpacing: 0.8, textTransform: "uppercase" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
