import { lazy, Suspense } from 'react';
import SectionFallback from '@/components/ui/SectionFallback';
import Seo from '@/components/ui/Seo';
import { absoluteUrl, site } from '@/config/site';
import { fr } from '@/content/fr';
import AboutIntro from '@/sections/home/AboutIntro';
import Hero from '@/sections/home/Hero';
import ProductsShowcase from '@/sections/home/ProductsShowcase';
import QualityBento from '@/sections/home/QualityBento';
import SpeciesMarquee from '@/sections/home/SpeciesMarquee';
import TrustBar from '@/sections/home/TrustBar';
import WhyUs from '@/sections/home/WhyUs';
import ProcessStrip from '@/sections/product/ProcessStrip';
import FinalCta from '@/sections/shared/FinalCta';

const NetworkMap = lazy(() => import('@/sections/home/NetworkMap'));
const Testimonials = lazy(() => import('@/sections/home/Testimonials'));

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: absoluteUrl('/'),
  logo: absoluteUrl(site.logoPath),
  description: fr.footer.description,
  email: site.email,
  telephone: site.phoneHref,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressCountry: site.countryCode,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.email,
      telephone: site.phoneHref,
      areaServed: ['MA', 'MR', 'SN'],
      availableLanguage: ['fr', 'en', 'ar'],
    },
  ],
};

export default function Home() {
  return (
    <>
      <Seo title={fr.seo.home.title} description={fr.seo.home.description} path="/" jsonLd={organizationSchema} />
      <Hero />
      <TrustBar />
      <SpeciesMarquee />
      <AboutIntro />
      <QualityBento />
      <ProductsShowcase />
      <ProcessStrip />
      <WhyUs />
      <Suspense fallback={<SectionFallback minHeight={900} />}>
        <NetworkMap />
      </Suspense>
      <Suspense fallback={<SectionFallback minHeight={560} />}>
        <Testimonials />
      </Suspense>
      <FinalCta
        heading={fr.finalCta.heading}
        text={fr.finalCta.text}
        primary={{ label: fr.finalCta.cta, to: '/contact' }}
        secondary={{ label: fr.finalCta.secondary, to: '/produits' }}
      />
    </>
  );
}
