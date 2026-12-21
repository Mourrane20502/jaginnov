import { AnimatePresence, motion } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import HubMarker from '@/components/ui/HubMarker';
import Reveal from '@/components/ui/Reveal';
import { fr } from '@/content/fr';
import { hubs } from '@/data/hubs';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/format';
import { gsap } from '@/lib/gsap';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  borderPaths,
  countryLabels,
  gambiaPath,
  iberiaPath,
  landPath,
  project,
  routeBetween,
} from '@/sections/home/mapGeometry';
import type { Hub } from '@/types/content';

const routes = hubs.slice(1).map((hub, index) => {
  const from = hubs[index] ?? hub;
  return { id: `${from.id}-${hub.id}`, d: routeBetween([from.lon, from.lat], [hub.lon, hub.lat], 110 - index * 60) };
});

function HubPin({ hub, active, onActivate, onDeactivate }: {
  hub: Hub;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const [x, y] = project([hub.lon, hub.lat]);
  const left = (x / MAP_WIDTH) * 100;
  const top = (y / MAP_HEIGHT) * 100;
  const tooltipLeft = left > 50;

  return (
    <div className="absolute" style={{ left: `${left}%`, top: `${top}%` }}>
      <button
        type="button"
        className="relative -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full"
        aria-describedby={active ? `hub-${hub.id}` : undefined}
        aria-label={`${hub.city}, ${hub.country}`}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        onClick={active ? onDeactivate : onActivate}
      >
        <HubMarker />
      </button>
      <AnimatePresence>
        {active ? (
          <motion.div
            id={`hub-${hub.id}`}
            role="tooltip"
            className={cn(
              'absolute top-1/2 z-20 w-52 -translate-y-1/2 rounded-2xl bg-white p-4 text-left shadow-card-hover',
              tooltipLeft ? 'right-8' : 'left-8',
            )}
            initial={{ opacity: 0, scale: 0.92, x: tooltipLeft ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ocean-700">{hub.country}</p>
            <p className="mt-1 font-heading text-lg font-bold text-ocean-900">{hub.city}</p>
            <p className="mt-1 text-sm font-medium text-ink-800">{hub.role}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function NetworkMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();
  const [activeHub, setActiveHub] = useState<string | null>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced) return;
    const ctx = gsap.context(() => {
      const lines = Array.from(svg.querySelectorAll<SVGPathElement>('[data-draw]'));
      lines.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.to(lines, {
        strokeDashoffset: 0,
        ease: 'none',
        stagger: 0.4,
        scrollTrigger: { trigger: svg, start: 'top 75%', end: 'center 45%', scrub: 0.6 },
      });
    }, svg);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="reseau" aria-labelledby="reseau-titre" className="section relative overflow-hidden bg-ocean-900 text-white">
      <div className="grain-overlay" aria-hidden="true" />
      <div aria-hidden="true" className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-ocean-600/30 blur-3xl" />
      <div className="container-content relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow-light">{fr.network.eyebrow}</p>
            <h2 id="reseau-titre" className="mt-3 text-h2 text-white">
              {fr.network.heading}
            </h2>
            <p className="mt-5 text-lead text-ocean-100">{fr.network.intro}</p>
          </Reveal>
          <ul className="mt-10 space-y-4">
            {hubs.map((hub, index) => (
              <Reveal as="li" key={hub.id} delay={index * 0.1}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveHub(hub.id)}
                  onMouseLeave={() => setActiveHub(null)}
                  onFocus={() => setActiveHub(hub.id)}
                  onBlur={() => setActiveHub(null)}
                  className={cn(
                    'flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors duration-300',
                    activeHub === hub.id ? 'border-sun-400/60 bg-white/10' : 'border-white/10 bg-white/5 hover:bg-white/10',
                  )}
                >
                  <HubMarker size="sm" className="mt-1.5" />
                  <span>
                    <span className="block font-heading text-lg font-bold text-white">
                      {hub.city}, {hub.country}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-sun-300">{hub.role}</span>
                    <span className="mt-1 block text-ocean-100">{hub.description}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="relative rounded-card border border-white/10 bg-ocean-800/60 p-3 shadow-glow">
            <div className="relative">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                className="block h-auto w-full"
                role="img"
                aria-label={fr.network.mapLabel}
              >
                <defs>
                  <pattern id="map-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#7DC5CD" opacity="0.18" />
                  </pattern>
                  {routes.map((route) => (
                    <mask id={`mask-${route.id}`} key={route.id} maskUnits="userSpaceOnUse">
                      <path data-draw d={route.d} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
                    </mask>
                  ))}
                </defs>
                <rect width={MAP_WIDTH} height={MAP_HEIGHT} rx="16" fill="url(#map-dots)" />
                <path d={iberiaPath} fill="#14687C" opacity="0.45" />
                <path d={landPath} fill="#14687C" stroke="#4AA8B4" strokeWidth="1.5" strokeLinejoin="round" />
                {borderPaths.map((d) => (
                  <path key={d} d={d} fill="none" stroke="#AEDDE2" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
                ))}
                <path d={gambiaPath} fill="#0F516C" stroke="#AEDDE2" strokeOpacity="0.45" strokeWidth="1" />
                {countryLabels.map(({ label, at, tone }) => {
                  const [x, y] = project(at);
                  return (
                    <text
                      key={label}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      className="font-heading"
                      fontSize={tone === 'main' ? 15 : 12}
                      fontWeight={700}
                      letterSpacing="3"
                      fill={tone === 'main' ? '#EEF8F9' : '#7DC5CD'}
                      opacity={tone === 'main' ? 0.9 : 0.6}
                    >
                      {label}
                    </text>
                  );
                })}
                <text
                  x={70}
                  y={300}
                  transform="rotate(-72 70 300)"
                  textAnchor="middle"
                  fontSize="13"
                  fontStyle="italic"
                  letterSpacing="4"
                  fill="#AEDDE2"
                  opacity="0.7"
                >
                  {fr.network.ocean}
                </text>
                {routes.map((route) => (
                  <path
                    key={route.id}
                    d={route.d}
                    fill="none"
                    stroke="#F2A541"
                    strokeWidth="2.5"
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                    mask={`url(#mask-${route.id})`}
                  />
                ))}
              </svg>
              {hubs.map((hub) => (
                <HubPin
                  key={hub.id}
                  hub={hub}
                  active={activeHub === hub.id}
                  onActivate={() => setActiveHub(hub.id)}
                  onDeactivate={() => setActiveHub(null)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
