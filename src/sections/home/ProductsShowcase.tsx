import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import ResponsiveImg from '@/components/ui/ResponsiveImg';
import { fr } from '@/content/fr';
import { categoryLabels, products, type Product } from '@/data/products';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/format';

function ShowcaseCard({ product, index, className }: { product: Product; index: number; className?: string }) {
  return (
    <Link
      to={`/produits/${product.slug}`}
      className={cn(
        'group relative block aspect-[4/5] shrink-0 overflow-hidden rounded-card bg-ocean-800 shadow-card-hover',
        className,
      )}
    >
      <ResponsiveImg
        image={product.image}
        sizes="(min-width: 1024px) 340px, 78vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110 motion-reduce:transition-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ocean-900 via-ocean-900/25 to-transparent" />
      <span
        aria-hidden="true"
        className="absolute right-5 top-4 font-heading text-5xl font-extrabold text-white/25 transition-colors duration-500 group-hover:text-sun-400"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean-900 backdrop-blur">
        {categoryLabels[product.category]}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="text-h3 text-white">{product.nameFr}</h3>
        <p className="mt-1 text-sm italic text-ocean-100">{product.scientificName}</p>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm leading-relaxed text-ocean-50">
            <span className="block pt-3">{product.shortDescription}</span>
          </p>
        </div>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sun-300">
          {fr.productsPreview.cardCta}
          <span className="sr-only"> : {product.nameFr}</span>
          <Icon name="arrow-right" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function Heading() {
  return (
    <div className="max-w-xl">
      <p className="eyebrow-light">{fr.productsPreview.eyebrow}</p>
      <h2 id="produits-titre" className="mt-3 text-h2 text-white">
        {fr.productsPreview.heading}
      </h2>
      <p className="mt-4 text-lead text-ocean-100">{fr.productsPreview.intro}</p>
    </div>
  );
}

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="h-1 w-48 overflow-hidden rounded-full bg-white/15">
      <motion.div className="h-full origin-left rounded-full bg-sun-500" style={{ scaleX: progress }} />
    </div>
  );
}

/** Défilement horizontal épinglé : le scroll vertical fait glisser la sélection de produits. */
function PinnedTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="produits"
      ref={sectionRef}
      aria-labelledby="produits-titre"
      className="relative bg-ocean-900"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container-content relative flex items-end justify-between gap-10">
          <Heading />
          <div className="flex shrink-0 flex-col items-end gap-4 pb-2">
            <p className="flex items-center gap-2 text-sm text-ocean-100">
              <Icon name="arrow-right" size={16} />
              {fr.productsPreview.scrollHint}
            </p>
            <ProgressBar progress={smoothProgress} />
          </div>
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative mt-12 flex w-max gap-6 pl-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))] pr-16 will-change-transform"
        >
          {products.map((product, index) => (
            <ShowcaseCard key={product.slug} product={product} index={index} className="w-[min(340px,30vh)] xl:w-[min(340px,34vh)]" />
          ))}
          <div className="flex w-[min(340px,34vh)] shrink-0 flex-col items-start justify-center gap-6 rounded-card border border-dashed border-white/25 p-8">
            <p className="font-heading text-2xl font-bold text-white">{fr.productsPreview.allProducts}</p>
            <ButtonLink to="/produits" icon="arrow-right" magnetic>
              {fr.productsPage.title}
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SwipeTrack() {
  return (
    <section id="produits" aria-labelledby="produits-titre" className="section relative overflow-hidden bg-ocean-900">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container-content relative">
        <Heading />
      </div>
      <ul className="no-scrollbar relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:gap-6">
        {products.map((product, index) => (
          <li key={product.slug} className="snap-start">
            <ShowcaseCard product={product} index={index} className="w-[72vw] max-w-[320px]" />
          </li>
        ))}
      </ul>
      <div className="container-content relative mt-10">
        <ButtonLink to="/produits" icon="arrow-right">
          {fr.productsPreview.allProducts}
        </ButtonLink>
      </div>
    </section>
  );
}

export default function ProductsShowcase() {
  const desktop = useMediaQuery('(min-width: 1024px) and (min-height: 640px)');
  const reduced = usePrefersReducedMotion();
  return desktop && !reduced ? <PinnedTrack /> : <SwipeTrack />;
}
