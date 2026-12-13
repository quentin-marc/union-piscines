import { BrickWall, Droplets, Layers } from 'lucide-react';
import CarteIcone from '../../components/carteIcone/CarteIcone';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Les piscines maçonnées sur mesure et leurs trois techniques de construction.

export default function Maconnees() {
  return (
    <Section fond="gris">
      <TitreSection titre="Piscines maçonnées sur mesure">
        <p>
          Envie d’une piscine sur-mesure ? Nous sommes à l’écoute de vos besoins, de vos exigences,
          et convenons ensemble de la taille, de la forme et de la profondeur de votre futur bassin.
          Deux modes de construction (avec ou sans débordement) :
        </p>
      </TitreSection>
      <GrilleCartes>
        <CarteIcone
          icone={BrickWall}
          titre="Parpaing à bancher"
          texte="Méthode de construction traditionnelle. Le parpaing permet la réalisation de bassin personnalisé, solide et à l’épreuve du temps."
        />
        <CarteIcone
          icone={Layers}
          titre="Béton armé monobloc"
          texte="Avec notre partenaire MARINAL : le béton est coulé en une seule étape, murs et fond. Aucun point de fragilité, donc aucun risque de perte d’étanchéité."
        />
        <CarteIcone
          icone={Droplets}
          titre="Membrane armée"
          texte="Des revêtements en membranes armées (P.V.C. 160/100e) soudées sur place pour épouser la forme de la piscine."
        />
      </GrilleCartes>
    </Section>
  );
}
