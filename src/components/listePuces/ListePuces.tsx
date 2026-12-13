import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import styles from './ListePuces.module.css';

// Liste à filets : chaque ligne commence par une icône d'accent (coche, équipe…).
// Une colonne jusqu'à la tablette, deux sur PC.

interface ListePucesProps {
  icone: LucideIcon;
  elements: readonly ReactNode[];
}

export default function ListePuces({ icone: Icone, elements }: ListePucesProps) {
  return (
    <ul className={styles.liste}>
      {elements.map((element, rang) => (
        // Les listes sont fixes : le rang suffit comme clé.
        <li key={rang} className={styles.ligne}>
          <Icone size={20} aria-hidden="true" className={styles.icone} />
          <span>{element}</span>
        </li>
      ))}
    </ul>
  );
}
