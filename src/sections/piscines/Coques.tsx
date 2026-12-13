import { Store } from 'lucide-react';
import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import styles from './Coques.module.css';

// Les piscines coques polyester, avec la mention du show-room.

export default function Coques() {
  return (
    <Section>
      <TexteImage image={IMAGES.poseCoqueGrue} alt="Pose d’une piscine coque à la grue">
        <TitreSection titre="Piscines coques" espace={false}>
          <p>
            Depuis plus de 30 ans, Union Piscines s’est imposée comme une référence pour
            l’installation de piscines coque polyester à Carcassonne et ses environs.
          </p>
          <p>
            D’installation rapide car la coque est conçue directement chez le fabricant, puis livrée
            chez vous, elle vous offre de nombreuses possibilités de personnalisation : de forme
            ronde, ovale, rectangulaire ou de petite, moyenne, grande taille. Grâce à notre équipe
            compétente, nous réalisons toutes les étapes de sa mise en place.
          </p>
        </TitreSection>
        <p className={styles.atout}>
          <Store size={22} aria-hidden="true" className={styles.icone} />
          Show-room de 1 000 m² à Carcassonne
        </p>
      </TexteImage>
    </Section>
  );
}
