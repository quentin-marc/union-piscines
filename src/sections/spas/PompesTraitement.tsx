import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './PompesTraitement.module.css';

// Pompes à chaleur et solutions de traitement de l'eau, sur fond bleu nuit.

export default function PompesTraitement() {
  return (
    <Section fond="sombre">
      <TitreSection titre="Pompes à chaleur et traitement" />
      <div className={styles.colonnes}>
        <p>
          Envie de vous baigner dès le mois d’avril jusqu’au mois d’octobre ? C’est possible, grâce
          aux pompes à chaleur. Nous saurons vous orienter vers la PAC idéale en fonction de la
          superficie de votre bassin, de vos attentes et de votre budget, et assurons
          l’installation.
        </p>
        <p>
          Chlore, sel par électrolyse, brome, bio UV, régulation pH ou oxygène actif : vous
          trouverez la solution de traitement qui vous convient. L’électrolyseur au sel transforme
          le sel en chlore naturel et vous dispense de mettre régulièrement des galets de chlore
          dans la piscine.
        </p>
      </div>
    </Section>
  );
}
