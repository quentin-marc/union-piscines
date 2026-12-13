import { Bath, BrickWall, PaintRoller, ThermometerSun, Waves, Wrench } from 'lucide-react';
import CarteIcone from '../../components/carteIcone/CarteIcone';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import LienFleche from '../../components/lienFleche/LienFleche';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { ROUTES } from '../../constants/navigation';

// Les six prestations, chacune renvoyant à la page qui la détaille.

const PRESTATIONS = [
  {
    icone: Waves,
    titre: 'Piscines coques',
    texte:
      'D’installation rapide car la coque est conçue directement chez le fabricant, puis livrée chez vous.',
    vers: ROUTES.piscines,
  },
  {
    icone: BrickWall,
    titre: 'Piscines maçonnées',
    texte: 'Des piscines traditionnelles adaptées à vos envies. Toutes les formes sont possibles.',
    vers: ROUTES.piscines,
  },
  {
    icone: PaintRoller,
    titre: 'Rénovation',
    texte: 'Changement de revêtement, rénovation de local technique, reprise des bassins fendus.',
    vers: ROUTES.renovation,
  },
  {
    icone: Wrench,
    titre: 'Dépannage et entretien',
    texte:
      'Remise en route, hivernage et SAV pour assurer le bon fonctionnement de votre piscine et de votre spa.',
    vers: ROUTES.renovation,
  },
  {
    icone: Bath,
    titre: 'Spas et saunas',
    texte:
      'Une large gamme de spas et des cabines de sauna, pour l’intérieur ou l’extérieur, en exposition dans nos magasins.',
    vers: ROUTES.spas,
  },
  {
    icone: ThermometerSun,
    titre: 'Équipements',
    texte:
      'Pompes à chaleur, couvertures, traitement de l’eau, produits, mobilier de jardin et analyse de l’eau gratuite.',
    vers: ROUTES.spas,
  },
];

export default function Prestations() {
  return (
    <Section fond="gris">
      <TitreSection titre="Nos prestations" />
      <GrilleCartes>
        {PRESTATIONS.map((prestation) => (
          <CarteIcone
            key={prestation.titre}
            icone={prestation.icone}
            titre={prestation.titre}
            texte={prestation.texte}
          >
            <LienFleche vers={prestation.vers}>
              Découvrir<span className="visuellement-masque"> : {prestation.titre}</span>
            </LienFleche>
          </CarteIcone>
        ))}
      </GrilleCartes>
    </Section>
  );
}
