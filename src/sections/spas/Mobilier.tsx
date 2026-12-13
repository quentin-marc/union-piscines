import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';

// Le mobilier de jardin des partenaires Proloisirs et Océo.

export default function Mobilier() {
  return (
    <Section fond="gris">
      <TexteImage image={IMAGES.salonJardin} alt="Salon de jardin en résine tressée">
        <TitreSection titre="Salon et mobilier de jardin" espace={false}>
          <p>
            Découvrez les collections de mobilier de jardin de nos partenaires Proloisirs et Océo :
            parasols, salons de jardin, chaises longues, transats, tables…
          </p>
          <p>
            Votre extérieur va devenir une pièce à part entière, où vous pourrez vivre des moments
            de joie et de détente avec vos proches !
          </p>
        </TitreSection>
      </TexteImage>
    </Section>
  );
}
