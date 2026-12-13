// Coordonnées, horaires et note Google d'Union Piscines, reprises de la maquette.
// Une seule source pour tout le site : accueil, pied de page et contact.

export interface Magasin {
  nom: string;
  rue: string;
  quartier: string;
  ville: string;
  telephone: string;
  telephoneLien: string;
  itineraire: string;
}

export const MAGASIN_SALVAZA: Magasin = {
  nom: 'Magasin Salvaza',
  rue: '180 allée Gilles de Roberval',
  quartier: 'ZI La Bouriette',
  ville: '11000 Carcassonne',
  telephone: '04 68 72 47 65',
  telephoneLien: 'tel:+33468724765',
  itineraire:
    'https://www.google.com/maps/search/?api=1&query=Union+Piscines+180+all%C3%A9e+Gilles+de+Roberval+Carcassonne',
};

export const MAGASIN_CITE_2: Magasin = {
  nom: 'Magasin Cité 2',
  rue: '5 rue Jean Monnet',
  quartier: 'ZAC Cité 2',
  ville: '11000 Carcassonne',
  telephone: '04 11 66 99 09',
  telephoneLien: 'tel:+33411669909',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=5+rue+Jean+Monnet+11000+Carcassonne',
};

export const ENTREPRISE = {
  nom: 'Union Piscines Carcassonne',
  email: 'contact@unionpiscines.fr',
  emailLien: 'mailto:contact@unionpiscines.fr',
  jours: 'Du lundi au samedi',
  matin: '9h00 – 12h00',
  apresMidi: '14h00 – 18h00 ou 19h00 selon la saison',
  zone: 'Intervention dans un rayon de 40 km autour de Carcassonne',
  magasins: [MAGASIN_SALVAZA, MAGASIN_CITE_2],
} as const;

// Note affichée telle quelle dans la maquette (fiche Google de l'entreprise).
export const AVIS_GOOGLE = {
  note: 4.6,
  noteAffichee: '4,6',
  nombre: 193,
  lien: MAGASIN_SALVAZA.itineraire,
} as const;
