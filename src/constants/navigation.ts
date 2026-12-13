// Routes du site : 6 pages, d'après le plan du site de la maquette.

export const ROUTES = {
  accueil: '/',
  piscines: '/piscines',
  renovation: '/renovation-entretien',
  spas: '/spas-equipements',
  realisations: '/realisations',
  contact: '/contact',
} as const;

export interface LienNavigation {
  libelle: string;
  chemin: string;
}

// Pages affichées dans l'en-tête PC (Contact y a son propre bouton « Nous contacter »).
export const NAVIGATION_PRINCIPALE: readonly LienNavigation[] = [
  { libelle: 'Accueil', chemin: ROUTES.accueil },
  { libelle: 'Piscines', chemin: ROUTES.piscines },
  { libelle: 'Rénovation et entretien', chemin: ROUTES.renovation },
  { libelle: 'Spas et équipements', chemin: ROUTES.spas },
  { libelle: 'Réalisations', chemin: ROUTES.realisations },
];

export const NAVIGATION_CONTACT: LienNavigation = {
  libelle: 'Nous contacter',
  chemin: ROUTES.contact,
};
