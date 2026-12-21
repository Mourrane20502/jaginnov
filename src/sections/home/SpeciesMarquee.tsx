import { fr } from '@/content/fr';
import { cn } from '@/lib/format';

function Row({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) {
  const items = [...fr.marquee, ...fr.marquee];
  return (
    <div className="group flex overflow-hidden">
      <ul
        className={cn(
          'flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none',
          reverse && '[animation-direction:reverse]',
        )}
      >
        {items.map((name, i) => (
          <li key={`${name}-${i}`} className="flex items-center">
            <span
              className={cn(
                'whitespace-nowrap px-6 font-heading text-[clamp(2.5rem,1.8rem+3.5vw,5rem)] font-extrabold uppercase leading-none tracking-tight md:px-10',
                outline ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(11,60,93,0.35)]' : 'text-ocean-900',
              )}
            >
              {name}
            </span>
            <span className="h-3 w-3 rotate-45 rounded-sm bg-sun-500" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Bandeau typographique décoratif : les espèces défilent en sens opposés. */
export default function SpeciesMarquee() {
  return (
    <div aria-hidden="true" className="space-y-4 overflow-hidden py-16 md:space-y-6 md:py-24">
      <Row />
      <Row reverse outline />
    </div>
  );
}
