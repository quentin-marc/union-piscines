import type { ImageSite } from '../../constants/images';
import Photo from '../photo/Photo';
import styles from './GrillePhotos.module.css';

// Galerie de photos 4:3 : trois colonnes sur PC, deux sur tablette. Sur mobile, l'aperçu de
// l'accueil garde deux colonnes, la page Réalisations passe à une seule.

export interface PhotoGalerie {
  image: ImageSite;
  alt: string;
}

interface GrillePhotosProps {
  photos: readonly PhotoGalerie[];
  mobile?: 'une' | 'deux';
}

export default function GrillePhotos({ photos, mobile = 'une' }: GrillePhotosProps) {
  return (
    <ul className={`${styles.grille} ${styles[mobile]}`}>
      {photos.map((photo) => (
        <li key={photo.image.src}>
          <Photo image={photo.image} alt={photo.alt} arrondi="petit" />
        </li>
      ))}
    </ul>
  );
}
