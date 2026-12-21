import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error("Élément racine '#root' introuvable dans index.html.");
}

// Les balises SEO statiques d'index.html servent aux robots qui n'exécutent pas JavaScript ;
// une fois l'application démarrée, react-helmet-async gère seul le <head>.
document.querySelectorAll('[data-seo-static]').forEach((node) => node.remove());

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
