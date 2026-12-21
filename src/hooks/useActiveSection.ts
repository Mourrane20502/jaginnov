import { useEffect, useState } from 'react';

/**
 * Renvoie l'identifiant de la section qui traverse le milieu de la fenêtre.
 * Les sections chargées en différé sont détectées grâce à un MutationObserver.
 */
export function useActiveSection(ids: readonly string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');

  useEffect(() => {
    if (!enabled) return;
    const observed = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    const attach = () => {
      key.split('|').forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      });
    };

    attach();
    const mo = new MutationObserver(attach);
    const main = document.getElementById('contenu');
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [key, enabled]);

  return enabled ? active : null;
}
