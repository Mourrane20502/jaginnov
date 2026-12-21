import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import ResponsiveImg from '@/components/ui/ResponsiveImg';
import { fr } from '@/content/fr';
import { categoryLabels, type Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  headingLevel?: 'h2' | 'h3';
}

export default function ProductCard({ product, headingLevel = 'h3' }: ProductCardProps) {
  const Heading = headingLevel;
  return (
    <Link
      to={`/produits/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-card-hover focus-visible:-translate-y-1.5"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ocean-900">
        <ResponsiveImg
          image={product.image}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ocean-900/80 via-ocean-900/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean-900 backdrop-blur">
          {categoryLabels[product.category]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-h3">{product.nameFr}</Heading>
        <p className="mt-1 text-sm italic text-ink-500">{product.scientificName}</p>
        <p className="mt-3 flex-1 text-ink-700">{product.shortDescription}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-ocean-700">
          {fr.productsPreview.cardCta}
          <span className="sr-only"> : {product.nameFr}</span>
          <Icon
            name="arrow-right"
            size={18}
            className="-translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          />
        </span>
      </div>
    </Link>
  );
}
