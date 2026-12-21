import { lazy, Suspense } from 'react';
import { useParams } from 'react-router';
import SectionFallback from '@/components/ui/SectionFallback';
import Seo from '@/components/ui/Seo';
import { absoluteUrl, site } from '@/config/site';
import { fr } from '@/content/fr';
import { categoryLabels, getProductBySlug, type Product } from '@/data/products';
import NotFound from '@/pages/NotFound';
import CulinaryUses from '@/sections/product/CulinaryUses';
import LongDescription from '@/sections/product/LongDescription';
import Nutrition from '@/sections/product/Nutrition';
import PackagingTable from '@/sections/product/PackagingTable';
import ProcessStrip from '@/sections/product/ProcessStrip';
import ProductHero from '@/sections/product/ProductHero';
import ProductPager from '@/sections/product/ProductPager';
import QuickSpecs from '@/sections/product/QuickSpecs';
import RelatedProducts from '@/sections/product/RelatedProducts';
import FinalCta from '@/sections/shared/FinalCta';

const Gallery = lazy(() => import('@/sections/product/Gallery'));

function productSchema(product: Product) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.nameFr,
      alternateName: [product.nameEn, product.scientificName],
      description: product.seoDescription,
      category: categoryLabels[product.category],
      image: [product.image, ...product.gallery].map((img) => absoluteUrl(img.src)),
      url: absoluteUrl(`/produits/${product.slug}`),
      brand: { '@type': 'Brand', name: site.name },
      manufacturer: { '@type': 'Organization', name: site.name, url: absoluteUrl('/') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: fr.product.breadcrumbHome, item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: fr.product.breadcrumbProducts, item: absoluteUrl('/produits') },
        { '@type': 'ListItem', position: 3, name: product.nameFr, item: absoluteUrl(`/produits/${product.slug}`) },
      ],
    },
  ];
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) return <NotFound />;

  return (
    <>
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={`/produits/${product.slug}`}
        image={product.image.src}
        imageAlt={product.image.alt}
        type="product"
        jsonLd={productSchema(product)}
      />
      <ProductHero product={product} />
      <QuickSpecs product={product} />
      <LongDescription product={product} />
      <Nutrition product={product} />
      <CulinaryUses product={product} />
      <Suspense fallback={<SectionFallback minHeight={640} />}>
        <Gallery product={product} />
      </Suspense>
      <PackagingTable product={product} />
      <ProcessStrip />
      <RelatedProducts product={product} />
      <ProductPager product={product} />
      <FinalCta
        heading={fr.product.finalCtaHeading(product.nameFr)}
        text={fr.product.finalCtaText}
        primary={{ label: fr.product.quoteCta, to: `/contact?produit=${product.slug}` }}
        secondary={{ label: fr.product.otherProducts, to: '/produits' }}
      />
    </>
  );
}
