import { motion } from 'framer-motion';
import ProductCard from '@/components/product/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { fr } from '@/content/fr';
import { getRelatedProducts, type Product } from '@/data/products';
import { fadeUp, stagger } from '@/lib/motion';

export default function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product, 3);
  return (
    <section aria-labelledby="similaires-titre" className="section bg-white">
      <div className="container-content">
        <SectionHeading id="similaires-titre" title={fr.product.relatedHeading} />
        <motion.ul
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={stagger(0.1)}
        >
          {related.map((item) => (
            <motion.li key={item.slug} variants={fadeUp}>
              <ProductCard product={item} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
