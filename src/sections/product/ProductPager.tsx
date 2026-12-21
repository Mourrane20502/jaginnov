import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import { getAdjacentProducts, type Product } from '@/data/products';

export default function ProductPager({ product }: { product: Product }) {
  const { prev, next } = getAdjacentProducts(product);
  return (
    <nav aria-label="Navigation entre les produits" className="border-y border-sand-200 bg-sand-50">
      <div className="container-content grid grid-cols-2 gap-4 py-8">
        <Link
          to={`/produits/${prev.slug}`}
          rel="prev"
          className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white"
        >
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ocean-900/15 text-ocean-900 transition-transform duration-300 group-hover:-translate-x-1">
            <Icon name="arrow-left" size={20} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm text-ink-600">{fr.product.prev}</span>
            <span className="block truncate font-heading text-lg font-bold text-ocean-900">{prev.nameFr}</span>
          </span>
        </Link>
        <Link
          to={`/produits/${next.slug}`}
          rel="next"
          className="group flex items-center justify-end gap-4 rounded-2xl p-3 text-right transition-colors hover:bg-white"
        >
          <span className="min-w-0">
            <span className="block text-sm text-ink-600">{fr.product.next}</span>
            <span className="block truncate font-heading text-lg font-bold text-ocean-900">{next.nameFr}</span>
          </span>
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ocean-900/15 text-ocean-900 transition-transform duration-300 group-hover:translate-x-1">
            <Icon name="arrow-right" size={20} />
          </span>
        </Link>
      </div>
    </nav>
  );
}
