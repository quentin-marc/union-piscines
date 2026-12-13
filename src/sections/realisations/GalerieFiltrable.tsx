import { useState } from 'react';
import GrillePhotos from '../../components/grillePhotos/GrillePhotos';
import type { PhotoGalerie } from '../../components/grillePhotos/GrillePhotos';
import Section from '../../components/section/Section';
import { IMAGES } from '../../constants/images';
import styles from './GalerieFiltrable.module.css';

// Galerie des chantiers, filtrable par type de piscine.

type Categorie = 'coques' | 'maconnees' | 'renovations';

interface Realisation extends PhotoGalerie {
  categorie: Categorie;
}

const FILTRES: readonly { valeur: Categorie | 'toutes'; libelle: string }[] = [
  { valeur: 'toutes', libelle: 'Toutes' },
  { valeur: 'coques', libelle: 'Coques' },
  { valeur: 'maconnees', libelle: 'Maçonnées' },
  { valeur: 'renovations', libelle: 'Rénovations' },
];

// TODO: faire confirmer par Union Piscines la catégorie de chaque chantier ; la maquette ne la
// précise pas, elle est déduite des pages où chaque photo apparaît.
const REALISATIONS: readonly Realisation[] = [
  {
    image: IMAGES.piscineDebordement,
    alt: 'Piscine à débordement avec terrasse bois',
    categorie: 'maconnees',
  },
  { image: IMAGES.piscineCourPierre, alt: 'Piscine dans une cour en pierre', categorie: 'coques' },
  {
    image: IMAGES.piscinePalmiers,
    alt: 'Grande piscine avec îlot de palmiers',
    categorie: 'maconnees',
  },
  {
    image: IMAGES.piscineEscalierAngle,
    alt: 'Piscine avec escalier d’angle',
    categorie: 'maconnees',
  },
  {
    image: IMAGES.piscineMargellesPierre,
    alt: 'Piscine avec margelles et mur en pierre',
    categorie: 'maconnees',
  },
  {
    image: IMAGES.piscineVoletAutomatique,
    alt: 'Piscine avec volet automatique',
    categorie: 'coques',
  },
  {
    image: IMAGES.piscineVoletTravertin,
    alt: 'Piscine avec volet et plage en travertin',
    categorie: 'renovations',
  },
  { image: IMAGES.poseCoqueGrue, alt: 'Pose d’une piscine coque à la grue', categorie: 'coques' },
  { image: IMAGES.bassinApres, alt: 'Bassin rénové', categorie: 'renovations' },
];

export default function GalerieFiltrable() {
  const [filtre, setFiltre] = useState<Categorie | 'toutes'>('toutes');
  const photos =
    filtre === 'toutes' ? REALISATIONS : REALISATIONS.filter((photo) => photo.categorie === filtre);

  return (
    <Section ariaLabel="Galerie des réalisations">
      <div className={styles.filtres} role="group" aria-label="Filtrer les réalisations">
        {FILTRES.map(({ valeur, libelle }) => (
          <button
            key={valeur}
            type="button"
            aria-pressed={filtre === valeur}
            className={`${styles.filtre} ${filtre === valeur ? styles.actif : ''}`}
            onClick={() => setFiltre(valeur)}
          >
            {libelle}
          </button>
        ))}
      </div>
      <GrillePhotos photos={photos} />
    </Section>
  );
}
