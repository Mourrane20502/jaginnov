import { motion, type Variants } from 'framer-motion';
import { useLayoutEffect, useRef, type MouseEvent } from 'react';
import oceanImage from '@/assets/images/scenes/atlantique.webp';
import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import Waves from '@/components/ui/Waves';
import { fr } from '@/content/fr';
import { useIntroDone } from '@/hooks/useIntroDone';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { gsap } from '@/lib/gsap';
import { easeOutExpo, stagger } from '@/lib/motion';
import HeroCollage from '@/sections/home/HeroCollage';

const word: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.85, ease: easeOutExpo } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};

function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--hero-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--hero-y', `${event.clientY - rect.top}px`);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const introDone = useIntroDone();
  const words = fr.hero.headline.split(' ');

  useLayoutEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(bgRef.current, { yPercent: 22, scale: 1.08, ease: 'none', scrollTrigger });
      gsap.to(linesRef.current, { yPercent: -30, ease: 'none', scrollTrigger });
      gsap.to(contentRef.current, { yPercent: 14, opacity: 0.2, ease: 'none', scrollTrigger });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="accueil"
      ref={sectionRef}
      aria-labelledby="hero-titre"
      onMouseMove={reduced ? undefined : trackSpotlight}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ocean-900 text-white"
    >
      <div ref={bgRef} aria-hidden="true" className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <img
          src={oceanImage}
          alt=""
          width={600}
          height={700}
          className="h-full w-full scale-110 animate-kenburns object-cover opacity-40 blur-[3px] motion-reduce:animate-none lg:opacity-25"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-ocean-900/95 via-ocean-900/80 to-ocean-800/70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden motion-safe:lg:block"
        style={{
          background:
            'radial-gradient(600px circle at var(--hero-x, 70%) var(--hero-y, 40%), rgba(42, 146, 159, 0.28), transparent 60%)',
        }}
      />
      <svg
        ref={linesRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-[70%] w-full text-ocean-300/10"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        fill="none"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M-40 ${120 + i * 48} C 280 ${40 + i * 52} 520 ${220 + i * 40} 760 ${140 + i * 46} S 1240 ${60 + i * 50} 1480 ${150 + i * 44}`}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
      </svg>
      <div className="grain-overlay" aria-hidden="true" />

      <div ref={contentRef} className="container-content relative z-10 grid items-center gap-14 pb-40 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-44 lg:pt-36">
        <motion.div initial="hidden" animate={introDone ? 'visible' : 'hidden'} variants={stagger(0.12, 0.05)}>
          <motion.p
            variants={fadeIn}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-ocean-50 backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sun-400 motion-reduce:animate-none" />
              <span className="relative h-2 w-2 rounded-full bg-sun-400" />
            </span>
            {fr.hero.eyebrow}
          </motion.p>

          <h1 id="hero-titre" className="mt-7 text-display text-white">
            <span className="sr-only">{fr.hero.headline}</span>
            <motion.span aria-hidden="true" className="block" variants={stagger(0.08, 0.1)}>
              {words.map((w, i) => (
                <span key={`${w}-${i}`}>
                  <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                    <motion.span
                      className={i >= words.length - 2 ? 'inline-block bg-gradient-to-r from-sun-300 to-sun-500 bg-clip-text text-transparent' : 'inline-block'}
                      variants={word}
                    >
                      {w}
                    </motion.span>
                  </span>
                  {i < words.length - 1 ? ' ' : null}
                </span>
              ))}
            </motion.span>
          </h1>

          <motion.p variants={fadeIn} className="mt-6 max-w-xl text-lead text-ocean-50">
            {fr.hero.subtitle}
          </motion.p>

          <motion.div variants={fadeIn} className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/produits" icon="arrow-right" magnetic>
              {fr.hero.primaryCta}
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" magnetic>
              {fr.hero.secondaryCta}
            </ButtonLink>
          </motion.div>
        </motion.div>

        <div className="hidden sm:block">
          <HeroCollage visible={introDone} />
        </div>
      </div>

      <a
        href="#confiance"
        className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-full p-2 text-white/85 hover:text-white md:flex lg:bottom-36"
      >
        <span className="sr-only">{fr.hero.scroll}</span>
        <span aria-hidden="true" className="flex h-11 w-7 justify-center rounded-full border-2 border-current pt-2">
          <span className="h-2 w-1 animate-bounce-soft rounded-full bg-current motion-reduce:animate-none" />
        </span>
        <Icon name="chevron-down" size={18} className="animate-bounce-soft motion-reduce:animate-none" />
      </a>

      <Waves />
    </section>
  );
}
