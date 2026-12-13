import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import { IMAGES } from '../../constants/images';
import styles from './PhotosMaconnees.module.css';

// Deux exemples de piscines maçonnées, côte à côte dès la tablette.

export default function PhotosMaconnees() {
  return (
    <Section ariaLabel="Exemples de piscines maçonnées">
      <div className={styles.grille}>
        <Photo image={IMAGES.piscineEscalierAngle} alt="Piscine maçonnée avec escalier d’angle" />
        <Photo image={IMAGES.piscinePalmiers} alt="Grande piscine avec îlot de palmiers" />
      </div>
    </Section>
  );
}
