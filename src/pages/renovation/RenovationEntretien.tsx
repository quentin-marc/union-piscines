import { Download } from 'lucide-react';
import AppelAction from '../../components/appelAction/AppelAction';
import Bouton from '../../components/bouton/Bouton';
import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { usePageMeta } from '../../hooks/usePageMeta';
import AvantApres from '../../sections/renovation/AvantApres';
import Depannage from '../../sections/renovation/Depannage';
import Renovation from '../../sections/renovation/Renovation';
import Saisons from '../../sections/renovation/Saisons';

// Page Rénovation et entretien : rénovation, avant/après, SAV, saisons, contrats d'entretien.

export default function RenovationEntretien() {
  usePageMeta(
    'Rénovation et entretien de piscine à Carcassonne — Union Piscines',
    'Rénovation de piscine (revêtement, local technique, bassins fendus, fuites), dépannage et SAV, remise en route, hivernage et contrats d’entretien autour de Carcassonne.',
  );

  return (
    <>
      <HeroPage
        titre="Rénovation et entretien"
        texte="L’entreprise Union Piscines est spécialisée dans la rénovation de piscine. Nos techniciens SAV assurent aussi le dépannage, la remise en route et l’hivernage de votre piscine et de votre spa."
        image={IMAGES.piscineVoletTravertin}
        alt="Piscine rénovée avec volet automatique"
      />
      <Renovation />
      <AvantApres />
      <Depannage />
      <Saisons />
      <AppelAction
        titre="Nos contrats d’entretien"
        texte="Pour que votre piscine reste en parfait état tout au long de l’année."
        boutonPrincipal={
          // TODO: déposer le contrat d'entretien en PDF (fourni par Union Piscines) dans
          // public/documents et y faire pointer ce bouton.
          <Bouton vers="#" icone={Download}>
            Télécharger le contrat
          </Bouton>
        }
      />
    </>
  );
}
