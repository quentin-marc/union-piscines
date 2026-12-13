// Avis Google affichés dans la maquette, cités tels quels.

export interface Avis {
  auteur: string;
  date: string;
  texte: string;
}

export const AVIS: readonly Avis[] = [
  {
    auteur: 'Lionel L.',
    date: 'décembre 2026',
    texte:
      '« L’équipe est très professionnelle. Le chantier s’est très bien passé, toutes nos attentes ont été satisfaites. Le personnel du magasin est très serviable. Je recommande à 100% »',
  },
  {
    auteur: 'Mireille',
    date: 'novembre 2026',
    texte:
      '« Très contents de notre piscine installée en juillet par Union Piscine ! Tout s’est très bien passé, nous sommes ravis du résultat. Une équipe sympa et professionnelle. … Nous recommandons sans hésiter et referons appel à eux avec plaisir si besoin ! »',
  },
  {
    auteur: 'Monique F.',
    date: 'septembre 2026',
    texte:
      '« Appelés pour une intervention urgente sur une pompe en panne en pleine canicule, j’ai rencontré une entreprise à mon écoute qui a fait tout son possible pour un dépannage dans la journée. Ponctuels, agréables, compétents, je n’ai qu’à me louer d’avoir fait appel à Union Piscine. »',
  },
];
