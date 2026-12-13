import { useCallback, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Menu } from 'lucide-react';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE } from '../../constants/navigation';
import Logo from '../logo/Logo';
import MenuMobile from '../menuMobile/MenuMobile';
import styles from './Header.module.css';

// En-tête blanc. PC : menu complet et « Nous contacter ». Mobile et tablette : bouton qui
// ouvre le menu plein écran.

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);

  // Stable d'un rendu à l'autre : le menu s'en sert dans un effet.
  const fermerMenu = useCallback(() => {
    setMenuOuvert(false);
    // Le focus revient au bouton qui a ouvert le menu, pour ne pas perdre le clavier.
    boutonMenu.current?.focus();
  }, []);

  return (
    <header className={styles.entete}>
      <div className={styles.barre}>
        <Logo />
        <nav aria-label="Menu principal" className={styles.navigation}>
          {NAVIGATION_PRINCIPALE.map((lien) => (
            <NavLink
              key={lien.chemin}
              to={lien.chemin}
              end
              className={({ isActive }) => `${styles.lien} ${isActive ? styles.actif : ''}`}
            >
              {lien.libelle}
            </NavLink>
          ))}
        </nav>
        <NavLink to={NAVIGATION_CONTACT.chemin} className={styles.contact}>
          {NAVIGATION_CONTACT.libelle}
        </NavLink>
        <button
          ref={boutonMenu}
          type="button"
          className={styles.boutonMenu}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          onClick={() => setMenuOuvert(true)}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>
      {menuOuvert && <MenuMobile onFermer={fermerMenu} />}
    </header>
  );
}
