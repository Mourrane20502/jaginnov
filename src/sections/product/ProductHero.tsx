import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ButtonLink from '@/components/ui/ButtonLink';
import ResponsiveImg from '@/components/ui/ResponsiveImg';
import Waves from '@/components/ui/Waves';
import { fr } from '@/content/fr';
import { categoryLabels, type Product } from '@/data/products';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { easeOutExpo } from '@/lib/motion';

export default function ProductHero({ product }: { product: Product }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);

  return (
    <section
      ref={ref}
      aria-labelledby="produit-titre"
      className="relative overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700 pb-32 pt-28 text-white md:pb-40 md:pt-36"
    >
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container-content relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Breadcrumb
            items={[
              { label: fr.product.breadcrumbHome, to: '/' },
              { label: fr.product.breadcrumbProducts, to: '/produits' },
              { label: product.nameFr },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <span className="mt-8 inline-flex rounded-full bg-sun-500/15 px-4 py-1.5 text-sm font-semibold text-sun-300 ring-1 ring-sun-400/40">
              {categoryLabels[product.category]}
            </span>
            <h1 id="produit-titre" className="mt-5 text-display text-white">
              {product.nameFr}
            </h1>
            <p className="mt-3 text-lg italic text-ocean-100">{product.scientificName}</p>
            <p className="mt-6 max-w-xl text-lead text-ocean-50">{product.shortDescription}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to={`/contact?produit=${product.slug}`} icon="arrow-right" magnetic>
                {fr.product.quoteCta}
              </ButtonLink>
              <ButtonLink to="/produits" variant="outline-light" icon="arrow-left" iconPosition="start">
                {fr.product.otherProducts}
              </ButtonLink>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-lg"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: easeOutExpo }}
        >
          <div aria-hidden="true" className="absolute inset-[-8%] animate-spin-slow rounded-full border border-dashed border-ocean-300/40 motion-reduce:animate-none" />
          <div aria-hidden="true" className="absolute inset-[4%] rounded-full bg-gradient-to-tr from-sun-500/30 via-ocean-400/20 to-transparent blur-2xl" />
          <motion.div style={{ y: imageY }} className="relative">
            <div className="animate-float motion-reduce:animate-none">
              <ResponsiveImg
                image={product.image}
                priority
                sizes="(min-width: 1024px) 512px, 90vw"
                className="aspect-[4/3] w-full rounded-card object-cover shadow-card-hover ring-1 ring-white/10"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
      <Waves />
    </section>
  );
}
