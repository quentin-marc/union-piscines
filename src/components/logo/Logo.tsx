import { Link } from 'react-router';
import { ROUTES } from '../../constants/navigation';
import { IMAGES } from '../../constants/images';
import styles from './Logo.module.css';

// Logo d'Union Piscines, lien vers l'accueil (en-tête et menu mobile).

interface LogoProps {
  onClick?: () => void;
}

export default function Logo({ onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.accueil}
      className={styles.lien}
      aria-label="Union Piscines Carcassonne, accueil"
      onClick={onClick}
    >
      <img
        src={IMAGES.logo.src}
        width={IMAGES.logo.largeur}
        height={IMAGES.logo.hauteur}
        alt=""
        className={styles.logo}
      />
    </Link>
  );
}
