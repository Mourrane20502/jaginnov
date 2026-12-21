import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import { easeOutExpo } from '@/lib/motion';

export default function WhyUs() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="pourquoi" aria-labelledby="pourquoi-titre" className="section">
      <div className="container-content grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">{fr.whyUs.eyebrow}</p>
          <h2 id="pourquoi-titre" className="mt-3 text-h2">
            {fr.whyUs.heading}
          </h2>
          <p className="mt-5 text-lead text-ink-600">{fr.whyUs.intro}</p>
          <div className="mt-10 hidden h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-sand-200 lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-ocean-600 to-sun-500" style={{ scaleX: progress }} />
          </div>
        </div>

        <ol ref={listRef} className="relative space-y-6 pl-8 md:pl-12">
          <span aria-hidden="true" className="absolute bottom-4 left-3 top-4 w-0.5 rounded-full bg-sand-200 md:left-5" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-0.5 origin-top rounded-full bg-gradient-to-b from-ocean-600 to-sun-500 md:left-5"
            style={{ scaleY: progress }}
          />
          {fr.whyUs.items.map((item, index) => (
            <motion.li
              key={item.title}
              className="relative rounded-card bg-white p-7 shadow-card md:p-9"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[1.7rem] top-9 h-3.5 w-3.5 rounded-full border-2 border-white bg-ocean-600 shadow md:-left-[2.2rem]"
              />
              <div className="flex items-start gap-5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ocean-900 text-sun-400">
                  <Icon name={item.icon} size={24} />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-ocean-600">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-h3">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{item.text}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
