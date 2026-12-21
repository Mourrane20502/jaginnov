import { useLocation } from 'react-router';
import ButtonLink from '@/components/ui/ButtonLink';
import Seo from '@/components/ui/Seo';
import Waves from '@/components/ui/Waves';
import { fr } from '@/content/fr';

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <>
      <Seo title={fr.seo.notFound.title} description={fr.seo.notFound.description} path={pathname} noindex />
      <section
        aria-labelledby="introuvable-titre"
        className="relative flex min-h-[80svh] items-center overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700 pb-32 pt-32 text-white"
      >
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container-content relative text-center">
          <p aria-hidden="true" className="font-heading text-[clamp(6rem,4rem+10vw,12rem)] font-extrabold leading-none text-white/15">
            404
          </p>
          <h1 id="introuvable-titre" className="-mt-6 text-h2 text-white md:-mt-10">
            {fr.notFound.title}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lead text-ocean-100">{fr.notFound.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/" icon="arrow-left" iconPosition="start">
              {fr.notFound.home}
            </ButtonLink>
            <ButtonLink to="/produits" variant="outline-light">
              {fr.notFound.products}
            </ButtonLink>
          </div>
        </div>
        <Waves />
      </section>
    </>
  );
}
