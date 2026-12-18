// Données de démonstration (version statique, sans base de données)
export type Etat = "Disponible" | "Emprunté" | "Maintenance";
export type Ordinateur = { code: string; marque: string; modele: string; salle: string; etat: Etat };
export type Apprenant = { matricule: string; nom: string; filiere: string; salle: string; emprunt: boolean };
export type Emprunt = { id: string; apprenant: string; ordinateur: string; salle: string; sortie: string; retourPrevu: string; statut: "À jour" | "En retard" | "Clôturé" };

export const salles = [
  { nom: "Salle Web", filiere: "Développement web", ordinateurs: 36, apprenants: 40 },
  { nom: "Salle Marketing", filiere: "Référent digital", ordinateurs: 28, apprenants: 30 },
  { nom: "Salle Créa", filiere: "Digital creator", ordinateurs: 20, apprenants: 26 },
];
export const ordinateurs: Ordinateur[] = [
  { code: "PC-001", marque: "HP", modele: "ProBook 450", salle: "Salle Web", etat: "Emprunté" },
  { code: "PC-002", marque: "HP", modele: "ProBook 450", salle: "Salle Web", etat: "Disponible" },
  { code: "PC-003", marque: "Dell", modele: "Latitude 5420", salle: "Salle Web", etat: "Maintenance" },
  { code: "PC-004", marque: "Lenovo", modele: "ThinkPad E14", salle: "Salle Marketing", etat: "Emprunté" },
  { code: "PC-005", marque: "Lenovo", modele: "ThinkPad E14", salle: "Salle Marketing", etat: "Disponible" },
  { code: "PC-006", marque: "Dell", modele: "Latitude 5420", salle: "Salle Créa", etat: "Emprunté" },
];
export const apprenants: Apprenant[] = [
  { matricule: "A14-001", nom: "Apprenant Démo 1", filiere: "Développement web", salle: "Salle Web", emprunt: true },
  { matricule: "A14-002", nom: "Apprenant Démo 2", filiere: "Développement web", salle: "Salle Web", emprunt: false },
  { matricule: "A14-003", nom: "Apprenant Démo 3", filiere: "Référent digital", salle: "Salle Marketing", emprunt: true },
  { matricule: "A14-004", nom: "Apprenant Démo 4", filiere: "Digital creator", salle: "Salle Créa", emprunt: true },
];
export const emprunts: Emprunt[] = [
  { id: "E-0001", apprenant: "Apprenant Démo 1", ordinateur: "PC-001", salle: "Salle Web", sortie: "2026-11-16", retourPrevu: "2026-11-23", statut: "À jour" },
  { id: "E-0002", apprenant: "Apprenant Démo 3", ordinateur: "PC-004", salle: "Salle Marketing", sortie: "2026-11-02", retourPrevu: "2026-11-09", statut: "En retard" },
  { id: "E-0003", apprenant: "Apprenant Démo 4", ordinateur: "PC-006", salle: "Salle Créa", sortie: "2026-11-18", retourPrevu: "2026-11-25", statut: "À jour" },
];
export const mouvements = [
  { date: "2026-11-21 09:12", type: "Emprunt", detail: "PC-001 → Apprenant Démo 1", auteur: "Coach démo" },
  { date: "2026-11-20 16:40", type: "Restitution", detail: "PC-009 ← Apprenant Démo 7", auteur: "Responsable campus" },
  { date: "2026-11-19 11:05", type: "Maintenance", detail: "PC-003 mis en maintenance", auteur: "Responsable campus" },
];
export const stats = { total: 84, disponibles: 22, empruntes: 54, maintenance: 8, retards: 1 };
