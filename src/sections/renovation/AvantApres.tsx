import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import styles from './AvantApres.module.css';

// Le même bassin avant et après rénovation, chaque photo étiquetée.

const PHOTOS = [
  { etiquette: 'Avant', image: IMAGES.bassinAvant, alt: 'Bassin avant rénovation' },
  { etiquette: 'Après', image: IMAGES.bassinApres, alt: 'Le même bassin après rénovation' },
];

export default function AvantApres() {
  return (
    <Section fond="gris">
      <TitreSection titre="Avant / après" />
      <div className={styles.grille}>
        {PHOTOS.map((photo) => (
          <figure key={photo.etiquette} className={styles.figure}>
            <Photo image={photo.image} alt={photo.alt} />
            <figcaption className={styles.etiquette}>{photo.etiquette}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
