import { motion } from 'framer-motion';
import qualityImage from '@/assets/images/gallery/sardines-hgt.webp';
import Icon from '@/components/ui/Icon';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { fr } from '@/content/fr';
import { fadeUp, stagger } from '@/lib/motion';

function LogisticsRoute() {
  const modes = fr.quality.logistics.modes;
  return (
    <div className="relative mt-8">
      <svg aria-hidden="true" className="absolute inset-x-6 top-6 h-px w-[calc(100%-3rem)] overflow-visible" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="0" stroke="#7DC5CD" strokeWidth="2" strokeDasharray="6 6" className="animate-dash motion-reduce:animate-none" />
      </svg>
      <ul className="relative flex justify-between">
        {modes.map((mode, i) => (
          <li key={mode.label} className="flex flex-col items-center gap-2">
            <motion.span
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean-900 text-sun-400 shadow-glow"
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.2 + i * 0.15 }}
            >
              <Icon name={mode.icon} size={22} />
            </motion.span>
            <span className="text-sm font-semibold text-ocean-900">{mode.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function QualityBento() {
  return (
    <section id="avantages" aria-labelledby="avantages-titre" className="section bg-white">
      <div className="container-content">
        <SectionHeading id="avantages-titre" eyebrow={fr.quality.eyebrow} title={fr.quality.heading} intro={fr.quality.intro} />

        <motion.ul
          className="mt-14 grid gap-5 md:grid-cols-6 lg:grid-rows-[auto_auto]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={stagger(0.12)}
        >
          <motion.li variants={fadeUp} className="md:col-span-6 lg:col-span-3 lg:row-span-2">
            <div className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-card shadow-card">
              <img
                src={qualityImage}
                alt={fr.quality.featured.imageAlt}
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ocean-900 via-ocean-900/60 to-transparent" />
              <div className="relative p-8 text-white md:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-500 text-ink-900 transition-transform duration-500 group-hover:rotate-[10deg]">
                  <Icon name="shield-check" size={24} />
                </span>
                <h3 className="mt-5 text-h3 text-white">{fr.quality.featured.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-ocean-50">{fr.quality.featured.text}</p>
              </div>
            </div>
          </motion.li>

          {fr.quality.items.map((item) => (
            <motion.li key={item.title} variants={fadeUp} className="md:col-span-3">
              <SpotlightCard>
                <div className="flex h-full gap-5 p-7">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ocean-50 text-ocean-700 transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <div>
                    <h3 className="text-h3">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-600">{item.text}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.li>
          ))}

          <motion.li variants={fadeUp} className="md:col-span-6 lg:col-span-6">
            <SpotlightCard>
              <div className="grid gap-8 p-7 md:grid-cols-2 md:items-center md:p-9">
                <div>
                  <h3 className="text-h3">{fr.quality.logistics.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{fr.quality.logistics.text}</p>
                </div>
                <LogisticsRoute />
              </div>
            </SpotlightCard>
          </motion.li>
        </motion.ul>

        <motion.blockquote
          className="mx-auto mt-16 max-w-3xl text-center font-heading text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-semibold leading-snug text-ocean-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span aria-hidden="true" className="text-sun-500">« </span>
          {fr.quality.quote}
          <span aria-hidden="true" className="text-sun-500"> »</span>
        </motion.blockquote>
      </div>
    </section>
  );
}
