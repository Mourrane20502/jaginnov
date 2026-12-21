import { motion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';
import { fadeUp, stagger } from '@/lib/motion';

export default function CulinaryUses({ product }: { product: Product }) {
  return (
    <section aria-labelledby="usages-titre" className="section">
      <div className="container-content">
        <h2 id="usages-titre" className="text-h2">
          {fr.product.culinaryHeading}
        </h2>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={fr.product.culinaryScrollLabel}
        className="no-scrollbar mt-8 overflow-x-auto pb-4 focus-visible:ring-inset"
      >
        <motion.ul
          className="container-content flex w-max min-w-full snap-x gap-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger(0.06)}
        >
          {product.culinaryUses.map((use) => (
            <motion.li key={use} variants={fadeUp} className="snap-start">
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ocean-900/10 bg-white px-5 py-3 font-medium text-ocean-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ocean-600 hover:bg-ocean-900 hover:text-white hover:shadow-glow">
                <Icon name="utensils" size={18} className="text-ocean-600" />
                {use}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
