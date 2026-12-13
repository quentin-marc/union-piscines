import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './LienFleche.module.css';

// Lien secondaire en couleur d'accent : « Découvrir → », « Itinéraire »…

interface LienFlecheProps {
  vers: string;
  // Icône placée avant le texte ; sans elle, une flèche suit le texte.
  icone?: LucideIcon;
  className?: string | undefined;
  children: ReactNode;
}

export default function LienFleche({
  vers,
  icone: Icone,
  className = '',
  children,
}: LienFlecheProps) {
  return (
    <LienAction vers={vers} className={`${styles.lien} ${className}`}>
      {Icone && <Icone size={16} aria-hidden="true" />}
      {children}
      {!Icone && <ArrowRight size={16} aria-hidden="true" />}
    </LienAction>
  );
}
