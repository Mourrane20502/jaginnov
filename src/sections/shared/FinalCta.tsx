import ButtonLink from '@/components/ui/ButtonLink';
import Reveal from '@/components/ui/Reveal';

interface CtaLink {
  label: string;
  to: string;
}

interface FinalCtaProps {
  id?: string;
  heading: string;
  text: string;
  primary: CtaLink;
  secondary?: CtaLink;
}

export default function FinalCta({ id = 'cta-final', heading, text, primary, secondary }: FinalCtaProps) {
  const titleId = `${id}-titre`;
  return (
    <section id={id} aria-labelledby={titleId} className="section pb-28 md:pb-36">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-ocean-900 via-ocean-600 to-ocean-800 bg-[length:220%_220%] px-6 py-16 text-center text-white shadow-glow animate-gradient-shift motion-reduce:animate-none md:px-16 md:py-20">
          <div className="grain-overlay" aria-hidden="true" />
          <svg
            aria-hidden="true"
            className="absolute -bottom-6 left-0 h-28 w-[140%] animate-float text-white/10 motion-reduce:animate-none"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0 60 C 240 0 480 0 720 60 S 1200 120 1440 60 V 120 H 0 Z" fill="currentColor" />
          </svg>
          <svg
            aria-hidden="true"
            className="absolute -top-4 right-0 h-20 w-[120%] animate-float text-sun-400/15 motion-reduce:animate-none"
            style={{ animationDelay: '-3s' }}
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0 60 C 240 120 480 120 720 60 S 1200 0 1440 60 V 0 H 0 Z" fill="currentColor" />
          </svg>
          <Reveal className="relative mx-auto max-w-2xl">
            <h2 id={titleId} className="text-h2 text-white">
              {heading}
            </h2>
            <p className="mt-5 text-lead text-ocean-50">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <ButtonLink to={primary.to} icon="arrow-right" magnetic>
                {primary.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink to={secondary.to} variant="outline-light">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
