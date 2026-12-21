import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router';
import rabatImage from '@/assets/images/scenes/rabat.webp';
import HubMarker from '@/components/ui/HubMarker';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import { fr } from '@/content/fr';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export default function AboutIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-8%', '8%']);
  const badgeY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [60, -60]);

  return (
    <section id="a-propos-intro" aria-labelledby="a-propos-intro-titre" className="section pt-0 md:pt-0">
      <div className="container-content grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div ref={ref} className="relative order-2 lg:order-1">
          <div className="relative aspect-[6/7] overflow-hidden rounded-[1.75rem] shadow-card-hover">
            <motion.img
              src={rabatImage}
              alt={fr.aboutIntro.imageAlt}
              width={600}
              height={700}
              loading="lazy"
              decoding="async"
              style={{ y: imageY }}
              className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover"
            />
          </div>
          <motion.div
            style={{ y: badgeY }}
            className="absolute bottom-6 right-4 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card-hover lg:-right-10 lg:bottom-10"
          >
            <HubMarker />
            <div>
              <p className="font-heading font-bold text-ocean-900">{fr.aboutIntro.badgeTitle}</p>
              <p className="text-sm text-ink-600">{fr.aboutIntro.badgeText}</p>
            </div>
          </motion.div>
          <div aria-hidden="true" className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-sun-400/30 blur-2xl" />
        </div>

        <Reveal className="order-1 lg:order-2">
          <p className="eyebrow">{fr.aboutIntro.eyebrow}</p>
          <h2 id="a-propos-intro-titre" className="mt-3 text-h2">
            {fr.aboutIntro.heading}
          </h2>
          <div className="mt-6 space-y-4 text-lead text-ink-700">
            {fr.aboutIntro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <figure className="mt-8 rounded-card border-l-4 border-sun-500 bg-white p-6 shadow-card">
            <figcaption className="text-sm font-semibold uppercase tracking-wider text-ocean-700">{fr.aboutIntro.missionLabel}</figcaption>
            <blockquote className="mt-2 font-heading text-lg font-semibold leading-snug text-ocean-900">
              <p>{fr.aboutIntro.mission}</p>
            </blockquote>
          </figure>
          <Link
            to="/a-propos"
            className="group mt-8 inline-flex items-center gap-2 rounded-full font-semibold text-ocean-700 hover:text-ocean-900"
          >
            <span className="link-underline">{fr.aboutIntro.cta}</span>
            <Icon name="arrow-right" size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
