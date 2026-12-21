import { motion } from 'framer-motion';
import CountUp from '@/components/ui/CountUp';
import { fr } from '@/content/fr';
import { fadeUp, stagger } from '@/lib/motion';

export default function TrustBar() {
  return (
    <section id="confiance" aria-labelledby="confiance-titre" className="relative z-10 -mt-10 md:-mt-14">
      <h2 id="confiance-titre" className="sr-only">
        {fr.trust.heading}
      </h2>
      <div className="container-content">
        <motion.ul
          className="grid divide-y divide-sand-200 rounded-card bg-white px-6 shadow-card-hover sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={stagger(0.15)}
        >
          {fr.trust.stats.map((stat) => (
            <motion.li key={stat.label} variants={fadeUp} className="flex flex-col items-center py-7 text-center md:py-9">
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                className="font-heading text-[clamp(2.5rem,2rem+2vw,3.5rem)] font-extrabold leading-none text-ocean-900"
              />
              <span className="mt-2 font-medium text-ink-600">{stat.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
