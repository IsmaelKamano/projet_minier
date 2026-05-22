import api from "./api";

export const siteService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/sites${params ? "?" + params : ""}`);
  },
  getById: (id) => api.get(`/sites/${id}`),
  create: (data) => api.post("/sites", data),
  update: (id, data) => api.put(`/sites/${id}`, data),
  changerStatut: (id, statut, motif) => api.patch(`/sites/${id}/statut`, { statut, motif }),
  validerTerrain: (id, data) => api.patch(`/sites/${id}/valider`, data),
  getStats: () => api.get("/sites/stats"),
};

// ── Mock data pour le développement ──
export const MOCK_SITES = [
  {
    id: 1, nom: "Site Sangarédi Nord",
    region: "Boké", prefecture: "Boké",
    substance: "Bauxite", type: "Industriel",
    operateur: "CBK Resources", statut: "Actif",
    superficie: "4200 ha", profondeur: "150m",
    coordonnees: { lat: 11.02, lng: -13.85 },
    mapX: 78, mapY: 138,
    dateOuverture: "12/04/2018",
    dernierControle: "10/01/2025",
    valideTerrain: true,
  },
  {
    id: 2, nom: "Mine de Fer Simandou",
    region: "N'Zérékoré", prefecture: "Beyla",
    substance: "Fer", type: "Industriel",
    operateur: "SIMFER S.A.", statut: "Actif",
    superficie: "2500 ha", profondeur: "300m",
    coordonnees: { lat: 8.5, lng: -9.0 },
    mapX: 282, mapY: 252,
    dateOuverture: "20/06/2021",
    dernierControle: "05/02/2025",
    valideTerrain: true,
  },
  {
    id: 3, nom: "Carrière Cimenterie Kindia",
    region: "Kindia", prefecture: "Kindia",
    substance: "Granite", type: "Artisanal",
    operateur: "GUINÉEMENT S.A.", statut: "Actif",
    superficie: "320 ha", profondeur: "40m",
    coordonnees: { lat: 10.05, lng: -12.85 },
    mapX: 120, mapY: 190,
    dateOuverture: "03/09/2019",
    dernierControle: "22/11/2024",
    valideTerrain: false,
  },
  {
    id: 4, nom: "Site Or Mandiana",
    region: "Kankan", prefecture: "Mandiana",
    substance: "Or", type: "Semi-industriel",
    operateur: "SEMAFO GUINÉE", statut: "Suspendu",
    superficie: "1800 ha", profondeur: "200m",
    coordonnees: { lat: 10.62, lng: -8.72 },
    mapX: 268, mapY: 165,
    dateOuverture: "14/01/2017",
    dernierControle: "18/09/2024",
    valideTerrain: true,
  },
  {
    id: 5, nom: "Zone Diamantifère Macenta",
    region: "N'Zérékoré", prefecture: "Macenta",
    substance: "Diamant", type: "Artisanal",
    operateur: "Artisans locaux", statut: "Actif",
    superficie: "180 ha", profondeur: "20m",
    coordonnees: { lat: 8.55, lng: -9.47 },
    mapX: 248, mapY: 248,
    dateOuverture: "07/03/2022",
    dernierControle: "12/12/2024",
    valideTerrain: false,
  },
  {
    id: 6, nom: "Mine Bauxite Télimélé",
    region: "Kindia", prefecture: "Télimélé",
    substance: "Bauxite", type: "Industriel",
    operateur: "ALUFER MINING", statut: "Fermé",
    superficie: "950 ha", profondeur: "120m",
    coordonnees: { lat: 10.9, lng: -13.03 },
    mapX: 148, mapY: 168,
    dateOuverture: "09/08/2015",
    dernierControle: "30/06/2023",
    valideTerrain: true,
  },
];

export const STATUTS_SITE = ["Actif", "Suspendu", "Fermé"];
export const TYPES_SITE = ["Industriel", "Semi-industriel", "Artisanal"];
