import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';

// Le service de dépannage et SAV.

export default function Depannage() {
  return (
    <Section>
      <TexteImage image={IMAGES.localTechnique} alt="Local technique rénové" format="portrait">
        <TitreSection titre="Dépannage et SAV" espace={false}>
          <p>
            Notre équipe de techniciens SAV qualifiés et expérimentés est à votre disposition pour
            résoudre tous les problèmes techniques que vous pourriez rencontrer avec votre piscine
            ou votre spa.
          </p>
          <p>
            Que ce soit pour des réparations, des diagnostics, des réglages ou des conseils, nos
            experts sont là pour vous offrir un service rapide, fiable et efficace.
          </p>
        </TitreSection>
      </TexteImage>
    </Section>
  );
}
