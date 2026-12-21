import { useEffect } from 'react';
import { useLocation } from 'react-router';

const RETRY_MS = 100;
const MAX_TRIES = 20;

/**
 * Remonte en haut de page à chaque changement de route, ou défile jusqu'à l'ancre
 * (ex. /#reseau) en attendant que la section, éventuellement chargée en différé, soit montée.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer = 0;
    const attempt = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      tries += 1;
      if (tries < MAX_TRIES) timer = window.setTimeout(attempt, RETRY_MS);
    };
    attempt();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
