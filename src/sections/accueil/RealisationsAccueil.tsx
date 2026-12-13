import GrillePhotos from '../../components/grillePhotos/GrillePhotos';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';

// Aperçu de six chantiers (la galerie complète est sur la page Réalisations).

const PHOTOS = [
  { image: IMAGES.piscineCourPierre, alt: 'Piscine dans une cour en pierre' },
  { image: IMAGES.piscineDebordement, alt: 'Piscine à débordement avec terrasse bois' },
  { image: IMAGES.piscinePalmiers, alt: 'Grande piscine avec îlot de palmiers' },
  { image: IMAGES.piscineVoletAutomatique, alt: 'Piscine avec volet automatique' },
  { image: IMAGES.piscineMargellesPierre, alt: 'Piscine avec margelles en pierre' },
  { image: IMAGES.poseCoqueGrue, alt: 'Pose d’une piscine coque à la grue' },
];

export default function RealisationsAccueil() {
  return (
    <Section>
      <TitreSection titre="Nos réalisations" />
      <GrillePhotos photos={PHOTOS} mobile="deux" />
    </Section>
  );
}
