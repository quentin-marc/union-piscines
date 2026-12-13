import type { ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { MAGASIN_SALVAZA } from '../../constants/entreprise';
import Bouton from '../bouton/Bouton';
import GroupeBoutons from '../groupeBoutons/GroupeBoutons';
import Section from '../section/Section';
import TitreSection from '../titreSection/TitreSection';

// Bande bleu nuit de fin de page : titre, texte facultatif, puis le bouton principal (« Demandez
// un devis » par défaut) et le numéro du magasin principal.

interface AppelActionProps {
  titre: string;
  texte?: string | undefined;
  // Remplace le bouton principal (ex. « Télécharger le contrat »).
  boutonPrincipal: ReactNode;
}

export default function AppelAction({ titre, texte, boutonPrincipal }: AppelActionProps) {
  return (
    <Section fond="sombre">
      <TitreSection titre={titre} espace={false}>
        {texte && <p>{texte}</p>}
      </TitreSection>
      <GroupeBoutons>
        {boutonPrincipal}
        <Bouton vers={MAGASIN_SALVAZA.telephoneLien} variante="contour" icone={Phone}>
          {MAGASIN_SALVAZA.telephone}
        </Bouton>
      </GroupeBoutons>
    </Section>
  );
}
