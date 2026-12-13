import type { ReactNode } from 'react';
import styles from './GroupeBoutons.module.css';

// Rangée de boutons : empilés pleine largeur sur mobile, côte à côte dès la tablette.

interface GroupeBoutonsProps {
  children: ReactNode;
}

export default function GroupeBoutons({ children }: GroupeBoutonsProps) {
  return <div className={styles.groupe}>{children}</div>;
}
