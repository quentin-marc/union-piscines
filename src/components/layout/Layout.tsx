import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Footer from '../footer/Footer';
import Header from '../header/Header';

// Gabarit commun à toutes les pages : en-tête, contenu de la route, pied de page.

export default function Layout() {
  const { pathname } = useLocation();

  // Une nouvelle page s'ouvre en haut, comme sur un site classique.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
