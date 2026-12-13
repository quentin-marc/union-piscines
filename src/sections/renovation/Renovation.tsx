import { Check } from 'lucide-react';
import ListePuces from '../../components/listePuces/ListePuces';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Les travaux de rénovation de bassin.

const TRAVAUX = [
  'Changement de revêtement (liner, membrane armée, PVC)',
  'Rénovation de local technique (changement pompes, système de traitement, filtre à sable…)',
  'Rénovation de bassins fendus avec la reprise de la maçonnerie, des pièces à sceller et la mise en place d’un nouveau revêtement',
  'Détection et réparation des fuites, des fissures et des décollements',
];

export default function Renovation() {
  return (
    <Section>
      <TitreSection titre="Redonner une nouvelle vie à votre bassin">
        <p>
          Nos professionnels interviennent dans les environs de Carcassonne et de Narbonne pour
          étudier dans un premier temps l’existant, et vous proposer des solutions adaptées à vos
          besoins. Un diagnostic au préalable va nous permettre de déceler les éventuels soucis et
          évaluer les travaux à effectuer.
        </p>
      </TitreSection>
      <ListePuces icone={Check} elements={TRAVAUX} />
    </Section>
  );
}
