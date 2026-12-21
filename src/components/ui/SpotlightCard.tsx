import type { MouseEvent, ReactNode } from 'react';
import { cn } from '@/lib/format';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

function trackPointer(event: MouseEvent<HTMLDivElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

export default function SpotlightCard({ children, className }: SpotlightCardProps) {
  return (
    <div
      onMouseMove={trackPointer}
      className={cn(
        'group relative h-full rounded-card bg-sand-200/80 p-px shadow-card transition-shadow duration-500 hover:shadow-glow',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="spotlight pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative h-full overflow-hidden rounded-[calc(1.25rem-1px)] bg-white">
        <div
          aria-hidden="true"
          className="spotlight-inner pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}
