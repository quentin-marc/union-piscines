import { Snowflake, Sun } from 'lucide-react';
import CarteIcone from '../../components/carteIcone/CarteIcone';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Ouverture de la piscine au printemps et hivernage à l'automne.

export default function Saisons() {
  return (
    <Section fond="gris">
      <TitreSection titre="Remise en route et hivernage" />
      <GrilleCartes colonnes={2}>
        <CarteIcone
          icone={Sun}
          titre="Ouverture de piscine"
          texte="Nous remettons votre piscine en service pour la saison estivale : nettoyage, mise en route des équipements, traitement de l’eau et vérifications pour une baignade sûre et agréable."
        />
        <CarteIcone
          icone={Snowflake}
          titre="Hivernage de piscine"
          texte="Avant l’arrivée de l’hiver : traitement de l’eau, protection des équipements contre le gel, stockage des accessoires, pour protéger votre piscine des intempéries."
        />
      </GrilleCartes>
    </Section>
  );
}
