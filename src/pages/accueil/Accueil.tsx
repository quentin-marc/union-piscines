import { usePageMeta } from '../../hooks/usePageMeta';
import AvisClients from '../../sections/accueil/AvisClients';
import Chiffres from '../../sections/accueil/Chiffres';
import Equipe from '../../sections/accueil/Equipe';
import HeroAccueil from '../../sections/accueil/HeroAccueil';
import InfosPratiques from '../../sections/accueil/InfosPratiques';
import Prestations from '../../sections/accueil/Prestations';
import RealisationsAccueil from '../../sections/accueil/RealisationsAccueil';

// Page d'accueil, dans l'ordre de la maquette.

export default function Accueil() {
  usePageMeta(
    'Union Piscines Carcassonne — Vente et construction de piscines depuis 1986',
    'Union Piscines, piscinier à Carcassonne depuis 1986 : piscines coques et maçonnées, rénovation, entretien, spas, saunas et équipements dans nos deux magasins.',
  );

  return (
    <>
      <HeroAccueil />
      <InfosPratiques />
      <Prestations />
      <Chiffres />
      <Equipe />
      <AvisClients />
      <RealisationsAccueil />
    </>
  );
}
