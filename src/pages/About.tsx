import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import storyImage from '@/assets/images/scenes/rabat.webp';
import HubMarker from '@/components/ui/HubMarker';
import Icon from '@/components/ui/Icon';
import PageHero from '@/components/ui/PageHero';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import Seo from '@/components/ui/Seo';
import { certifications, type CertificationKey } from '@/config/site';
import { fr } from '@/content/fr';
import { hubs } from '@/data/hubs';
import { easeOutExpo, fadeUp, stagger } from '@/lib/motion';
import FinalCta from '@/sections/shared/FinalCta';

const certificationLabels: Record<CertificationKey, string> = {
  haccp: 'HACCP',
  iso22000: 'ISO 22000',
  msc: 'MSC',
};

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section aria-labelledby="etapes-titre" className="section bg-white">
      <div className="container-content">
        <SectionHeading id="etapes-titre" title={fr.about.timelineHeading} align="center" />
        <ol ref={ref} className="relative mx-auto mt-14 max-w-3xl">
          <span aria-hidden="true" className="absolute bottom-2 left-[5.5rem] top-2 w-0.5 bg-sand-200 md:left-1/2" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-2 left-[5.5rem] top-2 w-0.5 origin-top bg-gradient-to-b from-ocean-600 to-sun-500 md:left-1/2"
            style={{ scaleY: progress }}
          />
          {fr.about.timeline.map((milestone, index) => {
            const right = index % 2 === 1;
            return (
              <motion.li
                key={milestone.year}
                className="relative mb-10 grid grid-cols-[4.5rem_1fr] gap-8 last:mb-0 md:grid-cols-2 md:gap-16"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.6, ease: easeOutExpo }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[5.5rem] top-2 h-4 w-4 -translate-x-[calc(50%-1px)] rounded-full border-[3px] border-white bg-ocean-600 shadow md:left-1/2"
                />
                <p className={`font-heading text-2xl font-extrabold text-ocean-600 md:text-right ${right ? 'md:order-2 md:text-left' : ''}`}>
                  {milestone.year}
                </p>
                <div className={right ? 'md:order-1 md:text-right' : ''}>
                  <h3 className="text-h3">{milestone.title}</h3>
                  <p className="mt-2 text-ink-600">{milestone.text}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default function About() {
  const enabledCertifications = (Object.keys(certifications) as CertificationKey[]).filter((key) => certifications[key]);

  return (
    <>
      <Seo title={fr.seo.about.title} description={fr.seo.about.description} path="/a-propos" />
      <PageHero
        title={fr.about.title}
        intro={fr.about.intro}
        breadcrumb={[{ label: fr.product.breadcrumbHome, to: '/' }, { label: fr.about.title }]}
      />

      <section aria-labelledby="histoire-titre" className="section">
        <div className="container-content grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">{fr.about.storyEyebrow}</p>
            <h2 id="histoire-titre" className="mt-3 text-h2">
              {fr.about.storyHeading}
            </h2>
            <div className="mt-6 space-y-4 text-lead text-ink-700">
              {fr.about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 rounded-card border-l-4 border-sun-500 bg-white p-6 shadow-card">
              <h3 className="text-lg">{fr.about.missionHeading}</h3>
              <p className="mt-2 text-ink-700">{fr.about.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div aria-hidden="true" className="absolute -inset-4 rotate-2 rounded-[1.75rem] bg-gradient-to-tr from-ocean-600/20 to-sun-500/20" />
            <img
              src={storyImage}
              alt={fr.about.storyImageAlt}
              width={600}
              height={700}
              loading="lazy"
              decoding="async"
              className="relative mx-auto aspect-[6/7] w-full max-w-md rounded-card object-cover shadow-card-hover"
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="valeurs-titre" className="section pt-0 md:pt-0">
        <div className="container-content">
          <SectionHeading id="valeurs-titre" title={fr.about.valuesHeading} align="center" />
          <motion.ul
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            variants={stagger(0.1)}
          >
            {fr.about.values.map((value) => (
              <motion.li key={value.title} variants={fadeUp} className="group rounded-card bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ocean-50 text-ocean-700 transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                  <Icon name={value.icon} size={24} />
                </span>
                <h3 className="mt-5 text-h3">{value.title}</h3>
                <p className="mt-2 text-ink-600">{value.text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <Timeline />

      <section aria-labelledby="hubs-titre" className="section">
        <div className="container-content">
          <SectionHeading id="hubs-titre" title={fr.about.hubsHeading} align="center" />
          <motion.ul
            className="mt-12 grid gap-6 md:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            variants={stagger(0.12)}
          >
            {hubs.map((hub) => (
              <motion.li key={hub.id} variants={fadeUp} className="relative overflow-hidden rounded-card bg-ocean-900 p-8 text-white shadow-card">
                <div className="grain-overlay" aria-hidden="true" />
                <div className="relative">
                  <HubMarker />
                  <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-sun-300">{hub.country}</p>
                  <h3 className="mt-1 text-h3 text-white">{hub.city}</h3>
                  <p className="mt-1 font-medium text-ocean-100">{hub.role}</p>
                  <p className="mt-4 text-ocean-100">{hub.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {enabledCertifications.length > 0 ? (
        <section aria-labelledby="certifications-titre" className="section pt-0 md:pt-0">
          <div className="container-content text-center">
            <h2 id="certifications-titre" className="text-h2">
              {fr.about.certificationsHeading}
            </h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-4">
              {enabledCertifications.map((key) => (
                <li key={key} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-ocean-900 shadow-card">
                  <Icon name="award" size={20} className="text-sun-600" />
                  {certificationLabels[key]}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FinalCta
        heading={fr.finalCta.heading}
        text={fr.finalCta.text}
        primary={{ label: fr.finalCta.cta, to: '/contact' }}
        secondary={{ label: fr.finalCta.secondary, to: '/produits' }}
      />
    </>
  );
}
