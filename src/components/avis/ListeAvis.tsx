import type { Avis } from '../../constants/avis';
import Etoiles from '../etoiles/Etoiles';
import styles from './ListeAvis.module.css';

// Cartes d'avis Google : cinq étoiles, citation, auteur et date.

interface ListeAvisProps {
  avis: readonly Avis[];
}

export default function ListeAvis({ avis }: ListeAvisProps) {
  return (
    <div className={styles.grille}>
      {avis.map((unAvis) => (
        <figure key={unAvis.auteur} className={styles.carte}>
          <Etoiles />
          <blockquote className={styles.citation}>{unAvis.texte}</blockquote>
          <figcaption className={styles.legende}>
            <span>
              <strong className={styles.auteur}>{unAvis.auteur}</strong> · {unAvis.date}
            </span>
            <span>Avis Google</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
