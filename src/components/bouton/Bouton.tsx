import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './Bouton.module.css';

// Bouton en pilule de la maquette, sous forme de lien (route, téléphone, fichier…).
// « contour » suit les couleurs de ton : bordure grise sur fond clair, claire sur fond sombre.

interface BoutonProps {
  vers: string;
  variante?: 'primaire' | 'contour';
  icone?: LucideIcon;
  pleineLargeur?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export default function Bouton({
  vers,
  variante = 'primaire',
  icone: Icone,
  pleineLargeur,
  onClick,
  children,
}: BoutonProps) {
  const classes = [styles.bouton, styles[variante], pleineLargeur ? styles.pleineLargeur : ''].join(
    ' ',
  );

  return (
    <LienAction vers={vers} className={classes} onClick={onClick}>
      {Icone && <Icone size={20} aria-hidden="true" className={styles.icone} />}
      <span>{children}</span>
    </LienAction>
  );
}
