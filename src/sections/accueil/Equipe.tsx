import { Users } from 'lucide-react';
import ListePuces from '../../components/listePuces/ListePuces';
import Section from '../../components/section/Section';
import TexteImage from '../../components/texteImage/TexteImage';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import styles from './Equipe.module.css';

// Présentation de l'équipe : photo et texte, puis les rôles de chacun.

const ROLES = [
  { role: 'Au bureau', noms: 'Daniel, Cathy et Marie' },
  { role: 'Préparation du chantier', noms: 'Julien, Florent, Richard' },
  { role: 'Mise en service', noms: 'Florian, Patrick ou Joël' },
  { role: 'Hydraulique, local technique', noms: 'Cédric, Clément, Loïc' },
  { role: 'Maçonnerie', noms: 'Téva' },
  { role: 'Commercial', noms: 'Florian et Idris, Patrick ou Joël' },
  {
    role: 'Magasin',
    noms: 'Philippe, Michael, Loïc et Nicolas, aidés de Baptiste, Lucas et Allan',
  },
];

export default function Equipe() {
  return (
    <Section>
      <TexteImage
        image={IMAGES.equipe}
        alt="L’équipe Union Piscines devant le magasin"
        format="large"
      >
        <TitreSection titre="Toute une équipe à votre service." espace={false}>
          <p>
            Union Piscines à Carcassonne, c’est près de 20 personnes complémentaires qui vous
            accompagnent dans votre projet : piscines en résine polyester, en maçonnerie avec
            étanchéité en membrane armée… de nombreuses solutions sont possibles.
          </p>
          <p>
            Faire appel à un professionnel, c’est aussi pouvoir s’appuyer sur un SAV et la garantie
            décennale.
          </p>
        </TitreSection>
      </TexteImage>
      <div className={styles.roles}>
        <ListePuces
          icone={Users}
          elements={ROLES.map(({ role, noms }) => (
            <>
              <strong>{role}</strong>
              <br />
              <span className={styles.noms}>{noms}</span>
            </>
          ))}
        />
      </div>
    </Section>
  );
}
