import type { ReactNode } from 'react';
import styles from './Section.module.css';

// Bande de page pleine largeur, au contenu centré. Les fonds blanc, gris et bleu nuit alternent
// comme dans la maquette ; le fond sombre passe les textes en clair (couleurs de ton).

interface SectionProps {
  fond?: 'blanc' | 'gris' | 'sombre';
  // « compact » : bloc formulaire de la page Contact, moins aéré que les autres sections.
  rythme?: 'normal' | 'compact';
  ariaLabel?: string;
  children: ReactNode;
}

export default function Section({
  fond = 'blanc',
  rythme = 'normal',
  ariaLabel,
  children,
}: SectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={`${styles.section} ${styles[fond]} ${styles[rythme]}`}
    >
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}
