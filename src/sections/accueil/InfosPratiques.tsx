import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Clock, Mail, MapPin, Navigation } from 'lucide-react';
import LienFleche from '../../components/lienFleche/LienFleche';
import { ENTREPRISE } from '../../constants/entreprise';
import styles from './InfosPratiques.module.css';

// Bandeau d'informations sous l'ouverture : horaires, les deux magasins, e-mail.
// Une colonne sur mobile, deux sur tablette, quatre sur PC.

interface InfoProps {
  icone: LucideIcon;
  libelle: string;
  children: ReactNode;
}

function Info({ icone: Icone, libelle, children }: InfoProps) {
  return (
    <div className={styles.info}>
      <span className={styles.icone}>
        <Icone size={20} aria-hidden="true" />
      </span>
      <h2 className={styles.libelle}>{libelle}</h2>
      {children}
    </div>
  );
}

export default function InfosPratiques() {
  return (
    <section aria-label="Informations pratiques" className={styles.bandeau}>
      <div className={styles.grille}>
        <Info icone={Clock} libelle="Horaires">
          <span className={styles.fort}>{ENTREPRISE.jours}</span>
          <span>{ENTREPRISE.matin}</span>
          <span>{ENTREPRISE.apresMidi}</span>
        </Info>
        {ENTREPRISE.magasins.map((magasin) => (
          <Info key={magasin.nom} icone={MapPin} libelle={magasin.nom}>
            <span>
              {magasin.rue}
              <br />
              {magasin.quartier}, Carcassonne
            </span>
            <a href={magasin.telephoneLien} className={styles.telephone}>
              {magasin.telephone}
            </a>
            <LienFleche vers={magasin.itineraire} icone={Navigation}>
              Itinéraire
            </LienFleche>
          </Info>
        ))}
        <Info icone={Mail} libelle="E-mail">
          <a href={ENTREPRISE.emailLien} className={`${styles.fort} ${styles.email}`}>
            {ENTREPRISE.email}
          </a>
          <span>{ENTREPRISE.zone}</span>
        </Info>
      </div>
    </section>
  );
}
