import { ArrowRight } from 'lucide-react';
import { AVIS_GOOGLE } from '../../constants/entreprise';
import Etoiles from '../etoiles/Etoiles';
import LienAction from '../lienAction/LienAction';
import styles from './NoteGoogle.module.css';

// Lien vers la fiche Google : étoiles, note et nombre d'avis. Il prend la couleur de titre de son
// contexte (clair sur la photo d'accueil, foncé ailleurs).

interface NoteGoogleProps {
  avecFleche?: boolean;
}

export default function NoteGoogle({ avecFleche = false }: NoteGoogleProps) {
  return (
    <LienAction vers={AVIS_GOOGLE.lien} className={styles.note}>
      <Etoiles note={AVIS_GOOGLE.note} />
      <span>
        <strong className={styles.valeur}>{AVIS_GOOGLE.noteAffichee}</strong> · {AVIS_GOOGLE.nombre}{' '}
        avis Google
      </span>
      {avecFleche && <ArrowRight size={18} aria-hidden="true" />}
    </LienAction>
  );
}
