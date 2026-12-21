import { cn } from '@/lib/format';

const wavePath =
  'M0 40 C 120 10 240 10 360 40 S 600 70 720 40 S 960 10 1080 40 S 1320 70 1440 40 C 1560 10 1680 10 1800 40 S 2040 70 2160 40 S 2400 10 2520 40 S 2760 70 2880 40 V 120 H 0 Z';

interface WavesProps {
  fill?: string;
  className?: string;
}

/** Vagues décoratives en boucle horizontale continue (le tracé est répété deux fois pour un raccord parfait). */
export default function Waves({ fill = '#F7F4EE', className }: WavesProps) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden md:h-28', className)}>
      <svg
        className="absolute bottom-0 left-0 h-full w-[200%] animate-wave-slow opacity-40 motion-reduce:animate-none"
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
      >
        <path d={wavePath} fill={fill} transform="translate(0 -12)" />
      </svg>
      <svg
        className="absolute bottom-0 left-0 h-full w-[200%] animate-wave opacity-100 motion-reduce:animate-none"
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        style={{ animationDirection: 'reverse' }}
      >
        <path d={wavePath} fill={fill} transform="translate(0 14)" />
      </svg>
    </div>
  );
}
