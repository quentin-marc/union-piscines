import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import styles from './HeroPage.module.css';

// Premier écran de chaque page : photo plein cadre assombrie (sauf sur Contact, fond uni), titre
// (h1), texte d'introduction, puis boutons et pied facultatifs. L'accueil a un titre plus grand.

interface HeroPageProps {
  titre: string;
  texte: string;
  image?: ImageSite | undefined;
  alt?: string | undefined;
  variante?: 'accueil' | 'page';
  children?: ReactNode;
}

export default function HeroPage({
  titre,
  texte,
  image,
  alt = '',
  variante = 'page',
  children,
}: HeroPageProps) {
  return (
    <section className={`${styles.hero} ${styles[variante]}`}>
      {image && (
        <>
          {/* Photo du premier écran : chargée tout de suite, en 720 px sur mobile. */}
          <img
            src={image.src}
            srcSet={image.srcset}
            sizes="100vw"
            width={image.largeur}
            height={image.hauteur}
            alt={alt}
            className={styles.photo}
          />
          <div className={styles.voile} aria-hidden="true" />
        </>
      )}
      <div className={styles.contenu}>
        <h1 className={styles.titre}>{titre}</h1>
        <p className={styles.texte}>{texte}</p>
        {children}
      </div>
    </section>
  );
}
