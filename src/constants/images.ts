// Photos du site, reprises de la maquette et converties en AVIF. Les dimensions réelles servent
// aux attributs width et height des <img>, qui évitent les décalages de mise en page.

export interface ImageSite {
  src: string;
  largeur: number;
  hauteur: number;
  // Variante plus légère, au format srcset (« fichier 720w, … ») : le navigateur choisit la plus
  // petite qui suffit à l'écran. Seules les photos d'ouverture en ont une.
  srcset?: string;
}

// BASE_URL suit l'option « base » de Vite : les chemins restent justes sous un sous-dossier.
function chemin(fichier: string): string {
  return `${import.meta.env.BASE_URL}images/${fichier}`;
}

function image(nom: string, largeur: number, hauteur: number): ImageSite {
  return { src: chemin(`${nom}.avif`), largeur, hauteur };
}

// Photo d'ouverture : la variante de 720 px sert les mobiles.
function imageHero(nom: string, largeur: number, hauteur: number): ImageSite {
  return {
    ...image(nom, largeur, hauteur),
    srcset: `${chemin(`${nom}-720.avif`)} 720w, ${chemin(`${nom}.avif`)} ${largeur}w`,
  };
}

export const IMAGES = {
  // Ouverture de l'accueil : aussi préchargée dans index.html, à garder en phase.
  piscineJardin: imageHero('piscine-jardin', 1420, 800),
  piscineDebordement: imageHero('piscine-debordement', 1068, 800),
  piscineVoletTravertin: imageHero('piscine-volet-travertin', 1068, 800),
  spaJardin: imageHero('spa-jardin', 1062, 800),
  piscineCourPierre: imageHero('piscine-cour-pierre', 1196, 800),
  equipe: image('equipe', 1470, 782),
  magasinSalvaza: image('magasin-salvaza', 1068, 800),
  magasinInterieur: image('magasin-interieur', 1068, 800),
  saunaTonneau: image('sauna-tonneau', 1068, 800),
  piscinePalmiers: image('piscine-palmiers', 1068, 800),
  piscineEscalierAngle: image('piscine-escalier-angle', 1068, 800),
  piscineMargellesPierre: image('piscine-margelles-pierre', 1064, 800),
  poseCoqueGrue: image('pose-coque-grue', 1470, 682),
  bassinAvant: image('bassin-avant', 1068, 800),
  bassinApres: image('bassin-apres', 1068, 800),
  localTechnique: image('local-technique', 600, 800),
  salonJardin: image('salon-jardin', 1200, 800),
  piscineVoletAutomatique: image('piscine-volet-automatique', 1068, 800),
  logo: image('logo', 636, 300),
  logoBlanc: image('logo-blanc', 636, 300),
} as const;
