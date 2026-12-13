import { Link } from 'react-router';
import { ENTREPRISE } from '../../constants/entreprise';
import { IMAGES } from '../../constants/images';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE } from '../../constants/navigation';
import styles from './Footer.module.css';

// Pied de page bleu nuit : logo, les deux magasins, horaires et plan du site, puis mentions.

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        <img
          src={IMAGES.logoBlanc.src}
          width={IMAGES.logoBlanc.largeur}
          height={IMAGES.logoBlanc.hauteur}
          alt={ENTREPRISE.nom}
          loading="lazy"
          className={styles.logo}
        />
        <div className={styles.colonnes}>
          {ENTREPRISE.magasins.map((magasin) => (
            <div key={magasin.nom}>
              <h2 className={styles.titre}>{magasin.nom}</h2>
              <p className={styles.texte}>
                {magasin.rue}
                <br />
                {magasin.quartier}, {magasin.ville}
                <br />
                <a href={magasin.telephoneLien} className={styles.lienFort}>
                  {magasin.telephone}
                </a>
              </p>
            </div>
          ))}
          <div>
            <h2 className={styles.titre}>Horaires</h2>
            <p className={styles.texte}>
              {ENTREPRISE.jours}
              <br />
              {ENTREPRISE.matin}
              <br />
              {ENTREPRISE.apresMidi}
              <br />
              <a href={ENTREPRISE.emailLien} className={styles.lienFort}>
                {ENTREPRISE.email}
              </a>
            </p>
          </div>
          <nav aria-labelledby="pied-plan">
            <h2 id="pied-plan" className={styles.titre}>
              Le site
            </h2>
            <ul className={styles.plan}>
              {[...NAVIGATION_PRINCIPALE, NAVIGATION_CONTACT].map((lien) => (
                <li key={lien.chemin}>
                  <Link to={lien.chemin} className={styles.lienDiscret}>
                    {lien.libelle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.bas}>
          <span>© {ENTREPRISE.nom}</span>
          {/* TODO: créer les pages Mentions légales et Politique de confidentialité (contenu à
              fournir par l'entreprise) puis y faire pointer ces liens. */}
          <a href="#" className={styles.lienDiscret}>
            Mentions légales
          </a>
          <a href="#" className={styles.lienDiscret}>
            Politique de confidentialité
          </a>
        </div>
      </div>
    </footer>
  );
}
