import { ShieldCheck } from 'lucide-react';
import Bouton from '../../components/bouton/Bouton';
import GroupeBoutons from '../../components/groupeBoutons/GroupeBoutons';
import HeroPage from '../../components/heroPage/HeroPage';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './HeroAccueil.module.css';

// Ouverture de l'accueil : promesse, deux boutons, puis note Google et garanties sous un filet.

export default function HeroAccueil() {
  return (
    <HeroPage
      variante="accueil"
      titre="Vente et construction de piscine à Carcassonne."
      texte="Toute une équipe à votre service, dans nos deux magasins à Carcassonne."
      image={IMAGES.piscineJardin}
      alt="Piscine réalisée par Union Piscines dans un jardin arboré"
    >
      <GroupeBoutons>
        <Bouton vers={ROUTES.contact}>Demandez un devis</Bouton>
        <Bouton vers={ROUTES.realisations} variante="contour">
          Nos réalisations
        </Bouton>
      </GroupeBoutons>
      <div className={styles.pied}>
        <NoteGoogle />
        <span className={styles.garantie}>
          <ShieldCheck size={20} aria-hidden="true" />
          Depuis 1986 · Garantie décennale
        </span>
      </div>
    </HeroPage>
  );
}
