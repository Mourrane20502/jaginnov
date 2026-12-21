import { useSearchParams } from 'react-router';
import ContactForm from '@/components/form/ContactForm';
import Icon, { type IconName } from '@/components/ui/Icon';
import PageHero from '@/components/ui/PageHero';
import Reveal from '@/components/ui/Reveal';
import Seo from '@/components/ui/Seo';
import { site } from '@/config/site';
import { fr } from '@/content/fr';

interface Detail {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
}

const details: Detail[] = [
  { icon: 'mail', label: fr.contact.email, value: site.email, href: `mailto:${site.email}` },
  { icon: 'phone', label: fr.contact.phone, value: site.phone, href: `tel:${site.phoneHref}` },
  { icon: 'map-pin', label: fr.contact.address, value: `${site.city}, ${site.country}` },
];

export default function Contact() {
  const [params] = useSearchParams();
  const produit = params.get('produit') ?? '';

  return (
    <>
      <Seo title={fr.seo.contact.title} description={fr.seo.contact.description} path="/contact" />
      <PageHero
        title={fr.contact.title}
        intro={fr.contact.intro}
        breadcrumb={[{ label: fr.product.breadcrumbHome, to: '/' }, { label: fr.contact.title }]}
      />

      <section aria-labelledby="formulaire-titre" className="section pt-8 md:pt-12">
        <div className="container-content grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <Reveal className="relative rounded-card bg-white p-6 shadow-card sm:p-10">
            <h2 id="formulaire-titre" className="text-h2">
              {fr.contact.formHeading}
            </h2>
            <div className="mt-8">
              <ContactForm key={produit} initialSpecies={produit} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-card bg-ocean-900 p-8 text-white shadow-card sm:p-10">
              <div className="grain-overlay" aria-hidden="true" />
              <div className="relative">
                <h2 className="text-h3 text-white">{fr.contact.detailsHeading}</h2>
                <address className="mt-8 space-y-6 not-italic">
                  {details.map((detail) => (
                    <div key={detail.label} className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sun-400">
                        <Icon name={detail.icon} size={20} />
                      </span>
                      <div>
                        <p className="text-sm text-ocean-200">{detail.label}</p>
                        {detail.href ? (
                          <a href={detail.href} className="link-underline rounded-sm text-lg font-semibold text-white">
                            {detail.value}
                          </a>
                        ) : (
                          <p className="text-lg font-semibold text-white">{detail.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </address>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fr.contact.mapsLinkLabel}
                  className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ocean-900 transition-colors hover:bg-sun-400"
                >
                  <Icon name="map-pin" size={18} />
                  {fr.contact.mapsLink}
                  <Icon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <p className="mt-6 text-sm text-ocean-200">{fr.contact.hours}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
