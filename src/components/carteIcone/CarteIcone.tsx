import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import styles from './CarteIcone.module.css';

// Carte arrondie : icône d'accent, titre (h3), texte, et lien facultatif en bas de carte.
// Blanche sur fond gris, grise sur fond blanc.

interface CarteIconeProps {
  icone: LucideIcon;
  titre: string;
  texte: string;
  fond?: 'blanc' | 'gris';
  children?: ReactNode;
}

export default function CarteIcone({
  icone: Icone,
  titre,
  texte,
  fond = 'blanc',
  children,
}: CarteIconeProps) {
  return (
    <div className={`${styles.carte} ${styles[fond]}`}>
      <Icone size={28} aria-hidden="true" className={styles.icone} />
      <h3 className={styles.titre}>{titre}</h3>
      <p className={styles.texte}>{texte}</p>
      {children && <div className={styles.pied}>{children}</div>}
    </div>
  );
}
