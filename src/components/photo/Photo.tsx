import type { ImageSite } from '../../constants/images';
import styles from './Photo.module.css';

// Photo arrondie au cadrage fixe (4:3 par défaut). Les photos hors du premier écran se chargent
// à l'approche.

interface PhotoProps {
  image: ImageSite;
  alt: string;
  format?: 'paysage' | 'large' | 'portrait' | 'panorama';
  arrondi?: 'normal' | 'petit';
  className?: string | undefined;
}

export default function Photo({
  image,
  alt,
  format = 'paysage',
  arrondi = 'normal',
  className = '',
}: PhotoProps) {
  return (
    <img
      src={image.src}
      width={image.largeur}
      height={image.hauteur}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${styles.photo} ${styles[format]} ${styles[arrondi]} ${className}`}
    />
  );
}
