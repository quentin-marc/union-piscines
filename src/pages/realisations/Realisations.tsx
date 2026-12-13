import AppelAction from '../../components/appelAction/AppelAction';
import Bouton from '../../components/bouton/Bouton';
import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import { usePageMeta } from '../../hooks/usePageMeta';
import GalerieFiltrable from '../../sections/realisations/GalerieFiltrable';

// Page Réalisations : galerie filtrable, puis appel au devis.

export default function Realisations() {
  usePageMeta(
    'Nos réalisations de piscines dans l’Aude — Union Piscines Carcassonne',
    'Piscines coques, piscines maçonnées et rénovations réalisées par Union Piscines autour de Carcassonne : découvrez nos chantiers en photos.',
  );

  return (
    <>
      <HeroPage
        titre="Nos réalisations"
        texte="Piscines coques, piscines maçonnées, rénovations : quelques-uns de nos chantiers dans l’Aude."
        image={IMAGES.piscineCourPierre}
        alt="Piscine dans une cour en pierre"
      />
      <GalerieFiltrable />
      <AppelAction
        titre="Votre projet est le prochain."
        boutonPrincipal={<Bouton vers={ROUTES.contact}>Demandez un devis</Bouton>}
      />
    </>
  );
}
