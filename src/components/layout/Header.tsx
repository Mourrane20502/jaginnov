import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import Logo from '@/components/ui/Logo';
import { fr } from '@/content/fr';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/format';
import type { NavItem } from '@/types/content';

const homeSections = ['accueil', 'confiance', 'a-propos-intro', 'avantages', 'produits', 'pourquoi', 'reseau', 'temoignages'];
const sectionToNav: Record<string, string> = {
  accueil: 'accueil',
  confiance: 'accueil',
  'a-propos-intro': 'accueil',
  avantages: 'accueil',
  produits: 'produits',
  reseau: 'reseau',
};

function isActive(item: NavItem, pathname: string, activeSection: string | null): boolean {
  if (pathname === '/') {
    return item.section !== undefined && activeSection !== null && sectionToNav[activeSection] === item.section;
  }
  if (item.to === '/' || item.to.startsWith('/#')) return false;
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

export default function Header() {
  const { pathname } = useLocation();
  const scrolled = useScrolled(40);
  const activeSection = useActiveSection(homeSections, pathname === '/');
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const solid = scrolled || menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuPath(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500',
        solid ? 'bg-sand-50/85 shadow-[0_1px_0_rgba(11,60,93,0.08),0_8px_24px_-12px_rgba(11,60,93,0.18)] backdrop-blur-lg' : 'bg-transparent',
      )}
    >
      <div
        className={cn(
          'container-content flex items-center justify-between gap-6 transition-[height] duration-500',
          scrolled ? 'h-16' : 'h-20 md:h-24',
        )}
      >
        <Link to="/" className="rounded-lg" aria-label="JAG INNOV, retour à l'accueil" onClick={() => setMenuPath(null)}>
          <Logo
            tone={solid ? 'dark' : 'light'}
            className={cn('origin-left transition-transform duration-500', scrolled && 'scale-90')}
          />
        </Link>

        <nav aria-label={fr.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {fr.nav.map((item) => {
              const active = isActive(item, pathname, activeSection);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? (item.to.startsWith('/#') ? 'location' : 'page') : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors',
                      solid ? 'text-ink-800 hover:text-ocean-700' : 'text-white/90 hover:text-white',
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-underline"
                        className={cn('absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full', solid ? 'bg-ocean-600' : 'bg-sun-400')}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink to="/contact" className="hidden !min-h-11 !px-5 !py-2.5 text-sm sm:inline-flex">
            {fr.headerCta}
          </ButtonLink>
          <button
            type="button"
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
              solid ? 'text-ocean-900 hover:bg-ocean-900/5' : 'text-white hover:bg-white/10',
            )}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? fr.a11y.closeMenu : fr.a11y.openMenu}
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="menu-mobile"
            aria-label={fr.a11y.mainNav}
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ocean-900/10 bg-sand-50 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-content flex flex-col gap-1 py-6">
              {fr.nav.map((item, index) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMenuPath(null)}
                    className="flex items-center justify-between rounded-xl px-3 py-4 font-heading text-2xl font-bold text-ocean-900 hover:bg-white"
                  >
                    {item.label}
                    <Icon name="arrow-right" size={20} className="text-ocean-600" />
                  </Link>
                </motion.li>
              ))}
              <li className="mt-4">
                <ButtonLink to="/contact" className="w-full">
                  {fr.headerCta}
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
