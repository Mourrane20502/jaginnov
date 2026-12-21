import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useEffect } from 'react';
import fishImage from '@/assets/images/products/sardines-400.webp';
import boatImage from '@/assets/images/scenes/peche.webp';
import oceanImage from '@/assets/images/scenes/atlantique.webp';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';
import { useFinePointer } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { easeOutExpo } from '@/lib/motion';

function useLayer(pointerX: MotionValue<number>, pointerY: MotionValue<number>, depth: number) {
  const x = useTransform(pointerX, (v) => v * depth);
  const y = useTransform(pointerY, (v) => v * depth);
  return { x, y };
}

interface HeroCollageProps {
  visible: boolean;
}

/** Composition photo interactive : inclinaison 3D et couches de profondeur qui suivent la souris. */
export default function HeroCollage({ visible }: HeroCollageProps) {
  const finePointer = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const interactive = finePointer && !reduced;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 80, damping: 20 });
  const pointerY = useSpring(rawY, { stiffness: 80, damping: 20 });
  const rotateY = useTransform(pointerX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(pointerY, [-1, 1], [6, -6]);
  const back = useLayer(pointerX, pointerY, -10);
  const front = useLayer(pointerX, pointerY, 26);
  const chips = useLayer(pointerX, pointerY, 40);

  useEffect(() => {
    if (!interactive) return;
    const onMove = (event: PointerEvent) => {
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [interactive, rawX, rawY]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 40, clipPath: 'inset(100% 0% 0% 0% round 1.25rem)' },
    animate: visible ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 1.25rem)' } : undefined,
    transition: { duration: 1.1, delay, ease: easeOutExpo },
  });

  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-[520px] [perspective:1400px]">
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
        <motion.div className="absolute inset-y-[4%] left-[14%] right-[6%]" style={back}>
          <motion.div className="h-full overflow-hidden rounded-card shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)]" {...enter(0.15)}>
            <img
              src={oceanImage}
              alt={fr.hero.collage.main}
              width={600}
              height={700}
              fetchPriority="high"
              className="h-full w-full animate-kenburns object-cover motion-reduce:animate-none"
            />
          </motion.div>
        </motion.div>

        <motion.div className="absolute -left-[2%] bottom-[2%] w-[48%]" style={front}>
          <motion.div className="overflow-hidden rounded-card ring-4 ring-ocean-900 shadow-card-hover" {...enter(0.45)}>
            <img src={boatImage} alt={fr.hero.collage.boat} width={630} height={400} className="aspect-[4/3] w-full object-cover" />
          </motion.div>
        </motion.div>

        <motion.div className="absolute -right-[4%] top-[-2%] w-[34%]" style={front}>
          <motion.div className="overflow-hidden rounded-card ring-4 ring-ocean-900 shadow-card-hover" {...enter(0.6)}>
            <img src={fishImage} alt={fr.hero.collage.fish} width={400} height={500} className="aspect-[4/5] w-full object-cover" />
          </motion.div>
        </motion.div>

        <motion.div className="absolute left-[2%] top-[14%]" style={chips}>
          <motion.div
            className="flex animate-float items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white shadow-card-hover backdrop-blur-md motion-reduce:animate-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={visible ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.95, ease: easeOutExpo }}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sun-500 text-ink-900">
              <Icon name="globe" size={18} />
            </span>
            <span>
              <span className="block font-heading text-sm font-bold">{fr.hero.chips.zone}</span>
              <span className="block text-xs text-ocean-100">{fr.hero.chips.zoneDetail}</span>
            </span>
          </motion.div>
        </motion.div>

        <motion.div className="absolute -right-[6%] bottom-[24%]" style={chips}>
          <motion.div
            className="flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card-hover motion-reduce:animate-none"
            style={{ animationDelay: '-2.5s' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={visible ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.6, delay: 1.1, ease: easeOutExpo }}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-900 text-sun-400">
              <Icon name="route" size={18} />
            </span>
            <span>
              <span className="block font-heading text-sm font-bold text-ocean-900">{fr.hero.chips.trace}</span>
              <span className="block text-xs text-ink-600">{fr.hero.chips.traceDetail}</span>
            </span>
          </motion.div>
        </motion.div>

        <motion.div className="absolute bottom-[-4%] right-[8%]" style={chips}>
          <motion.div
            className="flex items-center gap-2 rounded-full bg-sun-500 px-4 py-2 text-sm font-semibold text-ink-900 shadow-glow-sun"
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 1.25, ease: easeOutExpo }}
          >
            <Icon name="truck" size={16} />
            <Icon name="ship" size={16} />
            <Icon name="plane" size={16} />
            <span className="ml-1">{fr.hero.chips.modes}</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
