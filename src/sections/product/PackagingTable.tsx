import { motion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import type { Product } from '@/data/products';
import { easeOutExpo } from '@/lib/motion';

export default function PackagingTable({ product }: { product: Product }) {
  const [colLabel, colWeight, colNote] = fr.product.packagingColumns;

  return (
    <section aria-labelledby="conditionnement-titre" className="section">
      <div className="container-content">
        <h2 id="conditionnement-titre" className="text-h2">
          {fr.product.packagingHeading}
        </h2>

        <h3 className="mt-8 text-lg">{fr.product.formatsLabel}</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {product.availableFormats.map((format) => (
            <li key={format} className="inline-flex items-center gap-2 rounded-full bg-ocean-50 px-4 py-2 font-medium text-ocean-900">
              <Icon name="check" size={16} className="text-ocean-600" />
              {format}
            </li>
          ))}
        </ul>

        <div className="mt-10 overflow-x-auto rounded-card bg-white shadow-card">
          <table className="w-full min-w-[540px] text-left">
            <caption className="sr-only">{fr.product.packagingCaption}</caption>
            <thead className="bg-ocean-900 text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-heading font-bold">{colLabel}</th>
                <th scope="col" className="px-6 py-4 font-heading font-bold">{colWeight}</th>
                <th scope="col" className="px-6 py-4 font-heading font-bold">{colNote}</th>
              </tr>
            </thead>
            <tbody>
              {product.packaging.map((row, index) => (
                <motion.tr
                  key={`${row.label}-${row.weight}`}
                  className="border-t border-sand-200 transition-colors hover:bg-sand-50"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: easeOutExpo }}
                >
                  <th scope="row" className="px-6 py-4 font-semibold text-ocean-900">{row.label}</th>
                  <td className="px-6 py-4 text-ink-800">{row.weight}</td>
                  <td className="px-6 py-4 text-ink-600">{row.note}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
