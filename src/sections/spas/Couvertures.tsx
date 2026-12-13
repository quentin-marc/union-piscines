import { Circle, Layers, Shield, Umbrella } from 'lucide-react';
import CarteIcone from '../../components/carteIcone/CarteIcone';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Les quatre solutions pour couvrir la piscine.

export default function Couvertures() {
  return (
    <Section>
      <TitreSection titre="Couverture, bâche, volet">
        <p>
          Une gamme variée de solutions pour maintenir votre piscine sécurisée, propre et protégée
          tout au long de l’année.
        </p>
      </TitreSection>
      <GrilleCartes colonnes={4}>
        <CarteIcone
          fond="gris"
          icone={Shield}
          titre="Bâche à barre"
          texte="Une option solide et pratique, conçue pour empêcher l’accès à la piscine lorsqu’elle n’est pas utilisée."
        />
        <CarteIcone
          fond="gris"
          icone={Layers}
          titre="Volet automatique"
          texte="Une solution haut de gamme : protection optimale contre les débris et les feuilles, facile à utiliser et à entretenir."
        />
        <CarteIcone
          fond="gris"
          icone={Circle}
          titre="Bâche à bulles"
          texte="Une option économique qui maintient la température de l’eau et limite l’évaporation."
        />
        <CarteIcone
          fond="gris"
          icone={Umbrella}
          titre="Abri de piscine"
          texte="Télescopique, fixe ou rétractable, il prolonge la saison de baignade."
        />
      </GrilleCartes>
    </Section>
  );
}
