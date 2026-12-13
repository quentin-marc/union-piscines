import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import Photo from '../photo/Photo';
import styles from './TexteImage.module.css';

// Photo et texte côte à côte dès la tablette. Sur mobile, la photo passe au-dessus du texte ;
// « imageADroite » la place à droite sur tablette et PC.

interface TexteImageProps {
  image: ImageSite;
  alt: string;
  format?: 'paysage' | 'large' | 'portrait';
  imageADroite?: boolean;
  children: ReactNode;
}

export default function TexteImage({
  image,
  alt,
  format = 'paysage',
  imageADroite = false,
  children,
}: TexteImageProps) {
  return (
    <div className={`${styles.bloc} ${imageADroite ? styles.imageADroite : ''}`}>
      <Photo image={image} alt={alt} format={format} className={styles.photo} />
      <div>{children}</div>
    </div>
  );
}
