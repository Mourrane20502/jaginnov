import { animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { formatNumber } from '@/lib/format';

interface CountUpProps {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function CountUp({ value, decimals = 0, suffix = '', duration = 1.8, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduced = usePrefersReducedMotion();
  const final = `${formatNumber(value, decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduced) {
      node.textContent = final;
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = `${formatNumber(latest, decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, suffix, duration, final]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {`${formatNumber(0, decimals)}${suffix}`}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
