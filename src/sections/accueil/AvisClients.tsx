import ListeAvis from '../../components/avis/ListeAvis';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import Section from '../../components/section/Section';
import { AVIS } from '../../constants/avis';
import styles from './AvisClients.module.css';

// Trois avis Google, sous le titre et la note globale.

export default function AvisClients() {
  return (
    <Section fond="gris">
      <div className={styles.entete}>
        <h2 className={styles.titre}>Avis clients</h2>
        <NoteGoogle avecFleche />
      </div>
      <ListeAvis avis={AVIS} />
    </Section>
  );
}
