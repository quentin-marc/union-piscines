import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Sur GitHub Pages, le site est servi depuis un sous-dossier (/union-piscines/) : le build de
  // déploiement passe BASE_PATH, le développement local reste à la racine.
  base: process.env.BASE_PATH ?? '/',
  server: {
    port: 5173,
  },
});
