import { motion } from 'framer-motion';
import CountUp from '@/components/ui/CountUp';
import Icon from '@/components/ui/Icon';
import SectionHeading from '@/components/ui/SectionHeading';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';
import { fadeUp, stagger } from '@/lib/motion';

export default function Nutrition({ product }: { product: Product }) {
  return (
    <section aria-labelledby="nutrition-titre" className="section bg-white">
      <div className="container-content">
        <SectionHeading id="nutrition-titre" title={fr.product.nutritionHeading} />
        <motion.ul
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={stagger(0.1)}
        >
          {product.nutritionalHighlights.map((item) => (
            <motion.li
              key={item.label}
              variants={fadeUp}
              className="group rounded-card border border-sand-200 bg-sand-50 p-6 transition-colors duration-300 hover:border-ocean-200 hover:bg-white"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ocean-900 text-sun-400 transition-transform duration-500 group-hover:rotate-12">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="mt-5 text-lg">{item.label}</h3>
              {item.value !== undefined ? (
                <p className="mt-2 flex items-baseline gap-2">
                  <CountUp value={item.value} decimals={item.decimals} className="font-heading text-4xl font-extrabold text-ocean-900" />
                  <span className="text-sm font-medium text-ink-600">{item.unit}</span>
                </p>
              ) : null}
              <p className="mt-2 text-ink-600">{item.detail}</p>
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-6 text-sm italic text-ink-600">{fr.product.nutritionDisclaimer}</p>
      </div>
    </section>
  );
}
