import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import { X } from 'lucide-react';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE } from '../../constants/navigation';
import Bouton from '../bouton/Bouton';
import Logo from '../logo/Logo';
import styles from './MenuMobile.module.css';

// Menu plein écran du mobile et de la tablette (maquette « Menu mobile ») : liens alignés à
// droite, page courante en bleu, bouton « Nous contacter » en bas.

interface MenuMobileProps {
  onFermer: () => void;
}

export default function MenuMobile({ onFermer }: MenuMobileProps) {
  const boutonFermer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    boutonFermer.current?.focus();
    document.body.classList.add('sans-defilement');

    function surTouche(evenement: KeyboardEvent) {
      if (evenement.key === 'Escape') {
        onFermer();
      }
    }

    document.addEventListener('keydown', surTouche);
    return () => {
      document.body.classList.remove('sans-defilement');
      document.removeEventListener('keydown', surTouche);
    };
  }, [onFermer]);

  return (
    <div id="menu-mobile" className={styles.menu} role="dialog" aria-modal="true" aria-label="Menu">
      <div className={styles.haut}>
        <Logo onClick={onFermer} />
        <button
          ref={boutonFermer}
          type="button"
          className={styles.fermer}
          aria-label="Fermer le menu"
          onClick={onFermer}
        >
          <X size={24} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Menu principal" className={styles.navigation}>
        <ul className={styles.liste}>
          {NAVIGATION_PRINCIPALE.map((lien) => (
            <li key={lien.chemin}>
              <NavLink
                to={lien.chemin}
                end
                className={({ isActive }) => `${styles.lien} ${isActive ? styles.actif : ''}`}
                onClick={onFermer}
              >
                {lien.libelle}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Bouton vers={NAVIGATION_CONTACT.chemin} pleineLargeur onClick={onFermer}>
        {NAVIGATION_CONTACT.libelle}
      </Bouton>
    </div>
  );
}
