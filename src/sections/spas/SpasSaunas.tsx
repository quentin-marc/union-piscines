import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';

// Spas et saunas en exposition dans les magasins.

export default function SpasSaunas() {
  return (
    <Section>
      <TexteImage image={IMAGES.saunaTonneau} alt="Sauna tonneau installé dans un jardin">
        <TitreSection titre="Spas et saunas" espace={false}>
          <p>
            Union Piscines Carcassonne vous propose une large gamme de spas ainsi que des cabines de
            sauna. Que cela soit pour l’intérieur ou l’extérieur, vous trouverez dans l’un de nos
            magasins de nombreux modèles en exposition.
          </p>
          <p>
            Nous réalisons en amont une étude de faisabilité en prenant en compte l’aménagement de
            votre terrain, vos souhaits et votre budget.
          </p>
        </TitreSection>
      </TexteImage>
    </Section>
  );
}
