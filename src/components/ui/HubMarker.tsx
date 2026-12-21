import { cn } from '@/lib/format';

interface HubMarkerProps {
  className?: string;
  size?: 'sm' | 'md';
}

/** Repère de hub pulsant, partagé entre la carte du réseau et les cartes « Nos hubs ». */
export default function HubMarker({ className, size = 'md' }: HubMarkerProps) {
  const dot = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  return (
    <span aria-hidden="true" className={cn('relative inline-flex', dot, className)}>
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sun-500 motion-reduce:animate-none" />
      <span
        className="absolute inset-0 animate-pulse-ring rounded-full bg-sun-500 motion-reduce:hidden"
        style={{ animationDelay: '1.2s' }}
      />
      <span className={cn('relative rounded-full border-2 border-white bg-sun-500 shadow-glow-sun', dot)} />
    </span>
  );
}
