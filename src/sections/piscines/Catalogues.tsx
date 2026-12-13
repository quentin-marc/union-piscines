import ListeLiens from '../../components/listeLiens/ListeLiens';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Catalogues des fabricants et guide d'utilisation, à télécharger.

// TODO: déposer les PDF des catalogues (fournis par Union Piscines) dans public/documents et
// renseigner leurs liens ; « # » en attendant.
const CATALOGUES = [
  { libelle: 'Le catalogue 2026', lien: '#' },
  { libelle: 'SpacePools', lien: '#' },
  { libelle: 'Cocktail Piscine', lien: '#' },
  { libelle: 'La piscine Occitane', lien: '#' },
  { libelle: 'France Piscine Composite', lien: '#' },
  { libelle: 'Guide d’utilisation piscine', lien: '#' },
];

export default function Catalogues() {
  return (
    <Section fond="gris">
      <TitreSection titre="Nos catalogues" />
      <ListeLiens documents={CATALOGUES} />
    </Section>
  );
}
