import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useState } from 'react';
import ProductCard from '@/components/product/ProductCard';
import PageHero from '@/components/ui/PageHero';
import Seo from '@/components/ui/Seo';
import { fr } from '@/content/fr';
import { categoryFilters, products, type ProductCategory } from '@/data/products';
import { cn } from '@/lib/format';
import FinalCta from '@/sections/shared/FinalCta';

type Filter = ProductCategory | 'tous';

export default function Products() {
  const [filter, setFilter] = useState<Filter>('tous');
  const visible = filter === 'tous' ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <Seo title={fr.seo.products.title} description={fr.seo.products.description} path="/produits" />
      <PageHero
        title={fr.productsPage.title}
        intro={fr.productsPage.intro}
        breadcrumb={[{ label: fr.product.breadcrumbHome, to: '/' }, { label: fr.productsPage.title }]}
      />

      <section aria-labelledby="catalogue-titre" className="section pt-8 md:pt-12">
        <div className="container-content">
          <h2 id="catalogue-titre" className="sr-only">
            {fr.productsPage.title}
          </h2>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <LayoutGroup id="filtres">
              <div
                role="group"
                aria-label={fr.productsPage.filterLabel}
                className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0"
              >
                {categoryFilters.map((option) => {
                  const active = option.value === filter;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(option.value)}
                      className={cn(
                        'relative shrink-0 rounded-full px-4 py-3 text-[0.95rem] font-semibold transition-colors',
                        active ? 'text-ocean-900' : 'text-ink-600 hover:text-ocean-900',
                      )}
                    >
                      {option.label}
                      {active ? (
                        <motion.span
                          layoutId="filtre-actif"
                          className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-ocean-600"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
            <p className="text-sm font-medium text-ink-600" aria-live="polite">
              {fr.productsPage.count(visible.length)}
            </p>
          </div>

          <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((product) => (
                <motion.li
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard product={product} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <FinalCta
        heading={fr.productsPage.ctaHeading}
        text={fr.productsPage.ctaText}
        primary={{ label: fr.finalCta.cta, to: '/contact' }}
      />
    </>
  );
}
