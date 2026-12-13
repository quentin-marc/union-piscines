import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Chiffres.module.css';

// Bande bleu nuit des chiffres clés de l'entreprise.

const CHIFFRES = [
  { valeur: '2', libelle: 'magasins à Carcassonne' },
  { valeur: '+100', libelle: 'bassins coques par an' },
  { valeur: '+50', libelle: 'constructions et rénovations par an' },
  { valeur: '+30 ans', libelle: 'd’expérience' },
];

export default function Chiffres() {
  return (
    <Section fond="sombre">
      <TitreSection titre="Depuis 1986, à Carcassonne." />
      <dl className={styles.grille}>
        {CHIFFRES.map((chiffre) => (
          <div key={chiffre.libelle} className={styles.chiffre}>
            <dt className={styles.libelle}>{chiffre.libelle}</dt>
            <dd className={styles.valeur}>{chiffre.valeur}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
