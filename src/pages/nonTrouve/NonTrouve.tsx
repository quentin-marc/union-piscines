import Bouton from '../../components/bouton/Bouton';
import { ROUTES } from '../../constants/navigation';
import { usePageMeta } from '../../hooks/usePageMeta';
import styles from './NonTrouve.module.css';

// Page affichée pour une adresse inconnue.

export default function NonTrouve() {
  usePageMeta(
    'Page introuvable — Union Piscines Carcassonne',
    'Cette page n’existe pas ou a été déplacée.',
  );

  return (
    <section className={styles.page}>
      <h1 className={styles.titre}>Page introuvable</h1>
      <p className={styles.texte}>Cette page n’existe pas ou a été déplacée.</p>
      <Bouton vers={ROUTES.accueil}>Retour à l’accueil</Bouton>
    </section>
  );
}
