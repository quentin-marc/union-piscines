import AppelAction from '../../components/appelAction/AppelAction';
import Bouton from '../../components/bouton/Bouton';
import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import { usePageMeta } from '../../hooks/usePageMeta';
import Catalogues from '../../sections/piscines/Catalogues';
import Coques from '../../sections/piscines/Coques';
import Maconnees from '../../sections/piscines/Maconnees';
import PhotosMaconnees from '../../sections/piscines/PhotosMaconnees';

// Page Piscines : coques, maçonnées sur mesure, catalogues, puis appel au devis.

export default function Piscines() {
  usePageMeta(
    'Construction de piscines coques et maçonnées à Carcassonne — Union Piscines',
    'Piscines coques polyester et piscines maçonnées sur mesure (parpaing, béton armé monobloc, membrane armée) à Carcassonne. Show-room de 1 000 m² et devis sur mesure.',
  );

  return (
    <>
      <HeroPage
        titre="Construction de piscines"
        texte="Au service de votre confort depuis 1986, notre équipe vous accompagne dans votre projet de piscine en résine polyester et en maçonnerie avec étanchéité en membrane armée. La seule limite ? Votre imagination !"
        image={IMAGES.piscineDebordement}
        alt="Piscine à débordement construite par Union Piscines"
      />
      <Coques />
      <Maconnees />
      <PhotosMaconnees />
      <Catalogues />
      <AppelAction
        titre="Devis sur-mesure."
        texte="Réactifs à tous types de demandes, nous sommes disponibles par téléphone ou directement dans notre show-room. Vous pouvez également nous décrire vos besoins via le formulaire de contact, nous vous recontacterons rapidement."
        boutonPrincipal={<Bouton vers={ROUTES.contact}>Demandez un devis</Bouton>}
      />
    </>
  );
}
