import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}

export default function LongDescription({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const words = product.longDescription.map((paragraph) => paragraph.split(' '));
  const total = words.reduce((sum, list) => sum + list.length, 0);
  const offsets = words.map((_, p) => words.slice(0, p).reduce((sum, list) => sum + list.length, 0));

  return (
    <section aria-labelledby="description-titre" className="section">
      <div className="container-content grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">{product.nameEn}</p>
          <h2 id="description-titre" className="mt-3 text-h2">
            {fr.product.descriptionHeading}
          </h2>
        </div>
        <div ref={ref} className="space-y-6 text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] font-medium leading-relaxed text-ink-900">
          {words.map((list, p) => (
            <p key={p}>
              {list.map((w, i) => {
                const start = ((offsets[p] ?? 0) + i) / total;
                return (
                  <Word key={`${p}-${i}`} progress={scrollYProgress} range={[start, Math.min(start + 8 / total, 1)]}>
                    {w}
                  </Word>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
