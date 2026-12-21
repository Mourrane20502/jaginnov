import { AnimatePresence, motion, type PanInfo, type Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import SectionHeading from '@/components/ui/SectionHeading';
import { fr } from '@/content/fr';
import { testimonials } from '@/data/testimonials';
import { cn } from '@/lib/format';

const AUTOPLAY_MS = 6000;
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

const slide: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 80 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -80 }),
};

export default function Testimonials() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const paused = hovered || focused || userPaused;
  const total = testimonials.length;
  const current = testimonials[index];

  const go = (next: number, dir: number) => setSlide([(next + total) % total, dir]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setSlide(([i]) => [(i + 1) % total, 1]), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [paused, index, total]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(index + 1, 1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(index - 1, -1);
  };

  if (!current) return null;

  return (
    <section id="temoignages" aria-labelledby="temoignages-titre" className="section">
      <div className="container-content">
        <SectionHeading id="temoignages-titre" eyebrow={fr.testimonials.eyebrow} title={fr.testimonials.heading} align="center" />

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          aria-roledescription="carrousel"
          role="group"
          aria-label={fr.testimonials.heading}
        >
          <div className="grid overflow-hidden rounded-card bg-white shadow-card" aria-live={paused ? 'polite' : 'off'}>
            <AnimatePresence initial={false} custom={direction}>
              <motion.figure
                key={current.id}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={onDragEnd}
                className="col-start-1 row-start-1 cursor-grab touch-pan-y select-none p-8 active:cursor-grabbing md:p-12"
                aria-roledescription="diapositive"
                aria-label={`${index + 1} / ${total}`}
              >
                <span aria-hidden="true" className="block font-heading text-7xl leading-none text-sun-500">
                  “
                </span>
                <blockquote className="-mt-4 text-[clamp(1.125rem,1rem+0.6vw,1.375rem)] font-medium leading-relaxed text-ink-800">
                  <p>{current.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span aria-hidden="true" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ocean-900 text-sun-400">
                    <Icon name="users" size={22} />
                  </span>
                  <span>
                    <span className="block font-heading font-bold text-ocean-900">{current.author}</span>
                    <span className="block text-sm text-ink-600">{current.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? fr.testimonials.play : fr.testimonials.pause}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ocean-900/15 text-ocean-900 hover:bg-white"
            >
              <Icon name={userPaused ? 'play' : 'pause'} size={16} />
            </button>
            <ul className="flex items-center gap-1">
              {testimonials.map((t, i) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => go(i, i > index ? 1 : -1)}
                    aria-label={`${fr.testimonials.goTo} ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="flex h-11 items-center justify-center px-1.5"
                  >
                    <span className={cn('relative block h-2.5 rounded-full bg-ocean-900/20 transition-[width] duration-500', i === index ? 'w-10' : 'w-2.5')}>
                      {i === index ? (
                        <motion.span
                          layoutId="testimonial-dot"
                          className="absolute inset-0 rounded-full bg-ocean-600"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      ) : null}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
