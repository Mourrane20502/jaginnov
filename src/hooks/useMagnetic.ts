import { useMotionValue, useSpring, type MotionValue } from 'framer-motion';
import type { MouseEvent } from 'react';
import { useFinePointer } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Magnetic {
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMouseMove: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

export function useMagnetic(strength = 0.3): Magnetic {
  const finePointer = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18, mass: 0.4 });
  const active = finePointer && !reduced;

  return {
    x,
    y,
    onMouseMove: (event) => {
      if (!active) return;
      const rect = event.currentTarget.getBoundingClientRect();
      rawX.set((event.clientX - (rect.left + rect.width / 2)) * strength);
      rawY.set((event.clientY - (rect.top + rect.height / 2)) * strength);
    },
    onMouseLeave: () => {
      rawX.set(0);
      rawY.set(0);
    },
  };
}
