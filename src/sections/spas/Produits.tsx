import { Check, Droplets } from 'lucide-react';
import ListePuces from '../../components/listePuces/ListePuces';
import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import styles from './Produits.module.css';

// Produits et accessoires vendus en magasin, par famille.

const FAMILLES = [
  { nom: 'Traitement de l’eau', detail: 'analyseur, régulation automatique, sel, chlore, pH, UV…' },
  { nom: 'Nettoyage', detail: 'robots nettoyeurs, balais, épuisettes et aspirateurs' },
  { nom: 'Confort', detail: 'échelles, plongeoirs, douches solaires et jeux d’eau' },
  {
    nom: 'Équipements',
    detail: 'filtres, pompes et tout le nécessaire au bon fonctionnement de votre piscine',
  },
];

export default function Produits() {
  return (
    <Section fond="gris">
      <TexteImage image={IMAGES.magasinInterieur} alt="Le magasin Union Piscines" imageADroite>
        <TitreSection titre="Produits et accessoires" espace={false}>
          <p>
            Vous trouverez dans nos deux magasins à Carcassonne des produits de qualité,
            soigneusement sélectionnés pour répondre à tous vos besoins.
          </p>
        </TitreSection>
        <p className={styles.atout}>
          <Droplets size={22} aria-hidden="true" className={styles.icone} />
          Conseil personnalisé et analyse de l’eau gratuite
        </p>
      </TexteImage>
      <div className={styles.familles}>
        <ListePuces
          icone={Check}
          elements={FAMILLES.map(({ nom, detail }) => (
            <>
              <strong>{nom}</strong> : {detail}
            </>
          ))}
        />
      </div>
    </Section>
  );
}
