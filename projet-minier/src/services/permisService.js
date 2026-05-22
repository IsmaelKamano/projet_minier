import api from "./api";

export const permisService = {
  // Récupérer tous les permis (avec filtres optionnels)
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/permis${params ? "?" + params : ""}`);
  },

  // Récupérer un permis par ID
  getById: (id) => api.get(`/permis/${id}`),

  // Créer un nouveau permis
  create: (data) => api.post("/permis", data),

  // Modifier un permis
  update: (id, data) => api.put(`/permis/${id}`, data),

  // Clôturer un permis
  cloturer: (id, motif) => api.patch(`/permis/${id}/cloturer`, { motif }),

  // Historique d'un permis
  getHistorique: (id) => api.get(`/permis/${id}/historique`),

  // Ajouter un document à un permis
  addDocument: (id, document) => api.post(`/permis/${id}/documents`, document),

  // Supprimer un document
  deleteDocument: (permisId, docId) => api.delete(`/permis/${permisId}/documents/${docId}`),

  // Alertes d'expiration
  getAlertes: () => api.get("/permis/alertes"),

  // Statistiques
  getStats: () => api.get("/permis/stats"),
};

// ── Mock data pour le développement ──
export const MOCK_PERMIS = [
  {
    id: 1, numero: "PM-2021-0047", titulaire: "SIMFER S.A.",
    type: "Exploitation", substance: "Fer", region: "Boké",
    dateDelivrance: "15/03/2021", dateExpiration: "14/03/2026",
    statut: "Actif", superficie: "2500 ha",
    documents: [
      { id: 1, type: "Arrêté", nom: "Arrêté N°2021-047.pdf", date: "15/03/2021" }
    ]
  },
  {
    id: 2, numero: "PR-2022-0112", titulaire: "GUINÉE BAUXITE CO.",
    type: "Recherche", substance: "Bauxite", region: "Kindia",
    dateDelivrance: "02/07/2022", dateExpiration: "01/07/2025",
    statut: "Actif", superficie: "800 ha", documents: []
  },
  {
    id: 3, numero: "PM-2019-0031", titulaire: "SEMAFO GUINÉE",
    type: "Exploitation", substance: "Or", region: "Kankan",
    dateDelivrance: "10/01/2019", dateExpiration: "09/01/2024",
    statut: "Expiré", superficie: "1800 ha", documents: []
  },
  {
    id: 4, numero: "PA-2023-0008", titulaire: "ALUFER MINING",
    type: "Artisanal", substance: "Diamant", region: "N'Zérékoré",
    dateDelivrance: "20/05/2023", dateExpiration: "19/05/2026",
    statut: "Suspendu", superficie: "320 ha", documents: []
  },
  {
    id: 5, numero: "PM-2020-0076", titulaire: "CBK RESOURCES",
    type: "Exploitation", substance: "Bauxite", region: "Boké",
    dateDelivrance: "11/09/2020", dateExpiration: "10/09/2025",
    statut: "Actif", superficie: "4200 ha", documents: []
  },
  {
    id: 6, numero: "PR-2023-0044", titulaire: "OUEST AFRICAIN GOLD",
    type: "Recherche", substance: "Or", region: "Faranah",
    dateDelivrance: "14/02/2023", dateExpiration: "13/02/2026",
    statut: "En cours", superficie: "600 ha", documents: []
  },
];

export const TYPES_PERMIS = ["Exploitation", "Recherche", "Artisanal", "Prospection"];
export const SUBSTANCES = ["Or", "Bauxite", "Fer", "Diamant", "Manganèse", "Cuivre", "Chromite", "Granite"];
export const REGIONS = ["Boké", "Kindia", "Mamou", "Labé", "Faranah", "Kankan", "N'Zérékoré", "Conakry"];
export const TYPES_DOCUMENTS = ["Arrêté", "Convention", "Autorisation", "Rapport", "Carte"];
