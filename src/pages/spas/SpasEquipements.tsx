import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { usePageMeta } from '../../hooks/usePageMeta';
import Couvertures from '../../sections/spas/Couvertures';
import Mobilier from '../../sections/spas/Mobilier';
import PompesTraitement from '../../sections/spas/PompesTraitement';
import Produits from '../../sections/spas/Produits';
import SpasSaunas from '../../sections/spas/SpasSaunas';

// Page Spas et équipements : spas et saunas, produits, couvertures, PAC et traitement, mobilier.

export default function SpasEquipements() {
  usePageMeta(
    'Spas, saunas et équipements de piscine à Carcassonne — Union Piscines',
    'Spas, saunas, pompes à chaleur, traitement de l’eau, couvertures, volets, produits d’entretien et mobilier de jardin dans nos deux magasins de Carcassonne.',
  );

  return (
    <>
      <HeroPage
        titre="Spas et équipements"
        texte="Pompes à chaleur, électrolyseurs, entretien, pompe, sécurité, traitement et analyse de l’eau… dans nos magasins, vous trouverez de nombreux équipements dédiés à la piscine mais aussi un large choix de mobilier de jardin."
        image={IMAGES.spaJardin}
        alt="Spa installé dans un jardin"
      />
      <SpasSaunas />
      <Produits />
      <Couvertures />
      <PompesTraitement />
      <Mobilier />
    </>
  );
}
