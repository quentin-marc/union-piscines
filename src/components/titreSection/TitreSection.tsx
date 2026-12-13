import type { ReactNode } from 'react';
import styles from './TitreSection.module.css';

// Titre de section (h2) suivi de paragraphes facultatifs. « espace » écarte le bloc du contenu
// qui suit (grille de cartes, liste…) ; seul en fin de section, il n'en a pas besoin.

interface TitreSectionProps {
  titre: string;
  espace?: boolean;
  children?: ReactNode;
}

export default function TitreSection({ titre, espace = true, children }: TitreSectionProps) {
  return (
    <div className={`${styles.entete} ${espace ? styles.espace : ''}`}>
      <h2 className={styles.titre}>{titre}</h2>
      {children}
    </div>
  );
}
