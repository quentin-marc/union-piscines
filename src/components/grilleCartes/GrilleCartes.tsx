import type { ReactNode } from 'react';
import styles from './GrilleCartes.module.css';

// Grille de cartes : une colonne sur mobile, deux sur tablette, « colonnes » sur PC.

interface GrilleCartesProps {
  colonnes?: 2 | 3 | 4;
  children: ReactNode;
}

export default function GrilleCartes({ colonnes = 3, children }: GrilleCartesProps) {
  return <div className={`${styles.grille} ${styles[`pc${colonnes}`]}`}>{children}</div>;
}
