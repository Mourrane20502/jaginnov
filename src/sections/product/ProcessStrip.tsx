import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import { easeOutExpo } from '@/lib/motion';

export default function ProcessStrip() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section aria-labelledby="processus-titre" className="section relative overflow-hidden bg-ocean-900 text-white">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container-content relative">
        <h2 id="processus-titre" className="text-center text-h2 text-white">
          {fr.product.processHeading}
        </h2>
        <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute bottom-8 left-7 top-8 w-0.5 bg-white/15 md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:top-7 md:h-0.5 md:w-auto" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-8 left-7 top-8 hidden w-0.5 origin-top bg-gradient-to-b from-sun-500 to-ocean-300 max-md:block"
            style={{ scaleY: progress }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 origin-left bg-gradient-to-r from-sun-500 to-ocean-300 md:block"
            style={{ scaleX: progress }}
          />
          {fr.product.process.map((step, index) => (
            <motion.li
              key={step.title}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: easeOutExpo }}
            >
              <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sun-500 text-ink-900 shadow-glow-sun">
                <Icon name={step.icon} size={24} />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-sun-300">Étape {index + 1}</p>
                <h3 className="mt-1 text-h3 text-white">{step.title}</h3>
                <p className="mt-2 text-ocean-100">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
