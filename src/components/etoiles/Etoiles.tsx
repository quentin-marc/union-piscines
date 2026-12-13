import { Star, StarHalf } from 'lucide-react';
import styles from './Etoiles.module.css';

// Rangée d'étoiles jaunes pleines, avec une demi-étoile pour une note comme 4,6. L'ensemble porte
// la note pour les lecteurs d'écran.

interface EtoilesProps {
  note?: number;
  taille?: number;
}

export default function Etoiles({ note = 5, taille = 18 }: EtoilesProps) {
  const pleines = Math.floor(note);
  const demi = note - pleines >= 0.5;

  return (
    <span
      className={styles.etoiles}
      role="img"
      aria-label={`${String(note).replace('.', ',')} étoiles sur 5`}
    >
      {Array.from({ length: pleines }, (_, rang) => (
        <Star key={rang} size={taille} fill="currentColor" aria-hidden="true" />
      ))}
      {demi && <StarHalf size={taille} fill="currentColor" aria-hidden="true" />}
    </span>
  );
}
