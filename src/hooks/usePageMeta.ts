import { useEffect } from 'react';

// Titre de l'onglet et meta description propres à chaque page (référencement).

export function usePageMeta(titre: string, description: string) {
  useEffect(() => {
    document.title = titre;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [titre, description]);
}
