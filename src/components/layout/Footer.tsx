import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import Logo from '@/components/ui/Logo';
import { site } from '@/config/site';
import { fr } from '@/content/fr';
import { products } from '@/data/products';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative bg-ocean-900 text-ocean-100">
      <svg
        aria-hidden="true"
        className="absolute bottom-full left-0 h-12 w-full text-ocean-900 md:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0 50 C 180 10 360 10 540 40 S 900 80 1080 50 S 1320 20 1440 40 V 80 H 0 Z"
          fill="currentColor"
        />
      </svg>

      <div className="container-content grid gap-12 pb-10 pt-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="inline-block rounded-lg" aria-label="JAG INNOV, retour à l'accueil">
            <Logo tone="light" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">{fr.footer.description}</p>
        </div>

        <nav aria-labelledby="footer-liens">
          <h2 id="footer-liens" className="font-heading text-base font-bold text-white">
            {fr.footer.quickLinks}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {fr.nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-underline rounded-sm hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-produits">
          <h2 id="footer-produits" className="font-heading text-base font-bold text-white">
            {fr.footer.productLinks}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/produits/${product.slug}`} className="link-underline rounded-sm hover:text-white">
                  {product.nameFr}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-base font-bold text-white">{fr.footer.contact}</h2>
          <address className="mt-4 space-y-3 not-italic">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-sm hover:text-white">
              <Icon name="mail" size={18} className="shrink-0 text-sun-400" />
              <span className="link-underline">{site.email}</span>
            </a>
            <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 rounded-sm hover:text-white">
              <Icon name="phone" size={18} className="shrink-0 text-sun-400" />
              <span className="link-underline">{site.phone}</span>
            </a>
            <p className="flex items-center gap-3">
              <Icon name="map-pin" size={18} className="shrink-0 text-sun-400" />
              <span>
                {site.city}, {site.country}
              </span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-content py-6 text-sm text-ocean-200">{fr.footer.copyright(currentYear)}</p>
      </div>
    </footer>
  );
}
