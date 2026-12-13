import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import LienFleche from '../../components/lienFleche/LienFleche';
import { ENTREPRISE } from '../../constants/entreprise';
import { IMAGES } from '../../constants/images';
import styles from './Magasins.module.css';

// Colonne de la page Contact : les deux magasins (le premier avec sa façade), puis horaires,
// e-mail et zone d'intervention.

export default function Magasins() {
  return (
    <div className={styles.colonne}>
      {ENTREPRISE.magasins.map((magasin, rang) => (
        <div key={magasin.nom} className={styles.carte}>
          {rang === 0 && (
            <img
              src={IMAGES.magasinSalvaza.src}
              width={IMAGES.magasinSalvaza.largeur}
              height={IMAGES.magasinSalvaza.hauteur}
              alt={`Façade du ${magasin.nom}`}
              loading="lazy"
              className={styles.facade}
            />
          )}
          <div className={styles.corps}>
            <h3 className={styles.nom}>{magasin.nom}</h3>
            <span>
              {magasin.rue}, {magasin.quartier}, {magasin.ville}
            </span>
            <a href={magasin.telephoneLien} className={styles.telephone}>
              <Phone size={18} aria-hidden="true" />
              {magasin.telephone}
            </a>
            <LienFleche vers={magasin.itineraire} icone={Navigation}>
              Itinéraire
            </LienFleche>
          </div>
        </div>
      ))}
      <div className={`${styles.carte} ${styles.corps} ${styles.infos}`}>
        <p className={styles.info}>
          <Clock size={22} aria-hidden="true" className={styles.icone} />
          <span>
            <strong className={styles.fort}>{ENTREPRISE.jours}</strong>
            <br />
            {ENTREPRISE.matin} et {ENTREPRISE.apresMidi}
          </span>
        </p>
        <p className={styles.info}>
          <Mail size={22} aria-hidden="true" className={styles.icone} />
          <a href={ENTREPRISE.emailLien} className={`${styles.fort} ${styles.email}`}>
            {ENTREPRISE.email}
          </a>
        </p>
        <p className={styles.info}>
          <MapPin size={22} aria-hidden="true" className={styles.icone} />
          <span>
            Nous intervenons dans un rayon de 40 km autour de Carcassonne (de Villefranche à
            Lézignan).
          </span>
        </p>
      </div>
    </div>
  );
}
