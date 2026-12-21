import { motion } from 'framer-motion';
import Icon, { type IconName } from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';
import { fadeUp, stagger } from '@/lib/motion';

interface Spec {
  icon: IconName;
  label: string;
  value: string;
}

export default function QuickSpecs({ product }: { product: Product }) {
  const specs: Spec[] = [
    { icon: 'calendar', label: fr.product.specs.season, value: product.season },
    { icon: 'map-pin', label: fr.product.specs.origin, value: product.origin },
    { icon: 'layers', label: fr.product.specs.formats, value: product.availableFormats.join(' · ') },
    {
      icon: 'package',
      label: fr.product.specs.packaging,
      value: product.packaging.map((p) => `${p.label} ${p.weight}`).join(' · '),
    },
  ];

  return (
    <section aria-labelledby="specs-titre" className="relative z-10 -mt-12 md:-mt-16">
      <div className="container-content">
        <h2 id="specs-titre" className="sr-only">
          {fr.product.specsHeading}
        </h2>
        <motion.dl
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger(0.1)}
        >
          {specs.map((spec) => (
            <motion.div
              key={spec.label}
              variants={fadeUp}
              className="group rounded-card bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
            >
              <dt className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-ocean-700">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ocean-50 text-ocean-700 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={spec.icon} size={20} />
                </span>
                {spec.label}
              </dt>
              <dd className="mt-4 leading-relaxed text-ink-800">{spec.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
