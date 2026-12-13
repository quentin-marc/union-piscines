import HeroPage from '../../components/heroPage/HeroPage';
import Section from '../../components/section/Section';
import { usePageMeta } from '../../hooks/usePageMeta';
import FormulaireDevis from '../../sections/contact/FormulaireDevis';
import Magasins from '../../sections/contact/Magasins';
import styles from './PageContact.module.css';

// Page Contact : formulaire de devis à gauche, magasins et horaires à droite (dessous sur mobile).

export default function PageContact() {
  usePageMeta(
    'Contact et devis — Union Piscines Carcassonne',
    'Contactez Union Piscines pour un devis de piscine, de rénovation ou de spa : deux magasins à Carcassonne, du lundi au samedi, intervention dans un rayon de 40 km.',
  );

  return (
    <>
      <HeroPage
        titre="Nous contacter"
        texte="Une question ? Un projet de construction ou rénovation piscine ? N’hésitez pas à nous contacter."
      />
      <Section fond="gris" rythme="compact" ariaLabel="Formulaire et coordonnées">
        <div className={styles.grille}>
          <FormulaireDevis />
          <Magasins />
        </div>
      </Section>
    </>
  );
}
