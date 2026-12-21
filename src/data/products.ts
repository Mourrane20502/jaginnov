import type { IconName } from '@/components/ui/Icon';
import { photo } from '@/lib/images';
import type { ResponsiveImage } from '@/types/content';

export type ProductCategory = 'petits-pelagiques' | 'grands-pelagiques' | 'cotiers';

export const categoryLabels: Record<ProductCategory, string> = {
  'petits-pelagiques': 'Petit pélagique',
  'grands-pelagiques': 'Grand pélagique',
  cotiers: 'Côtier',
};

export const categoryFilters: { value: ProductCategory | 'tous'; label: string }[] = [
  { value: 'tous', label: 'Tous' },
  { value: 'petits-pelagiques', label: 'Petits pélagiques' },
  { value: 'grands-pelagiques', label: 'Grands pélagiques' },
  { value: 'cotiers', label: 'Côtiers' },
];

export interface PackagingOption {
  label: string;
  weight: string;
  note: string;
}

export interface NutritionalHighlight {
  icon: IconName;
  label: string;
  value?: number;
  decimals?: number;
  unit?: string;
  detail: string;
}

export interface Product {
  id: number;
  slug: string;
  nameFr: string;
  nameEn: string;
  scientificName: string;
  category: ProductCategory;
  featured: boolean;
  shortDescription: string;
  longDescription: string[];
  season: string;
  origin: string;
  availableFormats: string[];
  packaging: PackagingOption[];
  nutritionalHighlights: NutritionalHighlight[];
  culinaryUses: string[];
  image: ResponsiveImage;
  gallery: ResponsiveImage[];
  seoTitle: string;
  seoDescription: string;
}

function mainImage(slug: string, alt: string): ResponsiveImage {
  return photo(`products/${slug}`, alt, `products/${slug}-400`);
}

const sceneBoat = (): ResponsiveImage =>
  photo('scenes/peche', 'Chalutier de pêche en mer, coque bleue et rouge, au large de la côte atlantique');
const sceneOcean = (): ResponsiveImage =>
  photo('scenes/atlantique', "Bateaux de pêche naviguant sur l'océan Atlantique au coucher du soleil");

export const products: Product[] = [
  {
    id: 1,
    slug: 'sardines',
    nameFr: 'Sardines',
    nameEn: 'European pilchard',
    scientificName: 'Sardina pilchardus',
    category: 'petits-pelagiques',
    featured: true,
    shortDescription: 'La star des côtes atlantiques, riche en oméga-3.',
    longDescription: [
      "Emblème des côtes marocaines, la sardine est l'un des poissons les plus consommés au monde. Sa chair fine et grasse, son goût franc et sa richesse en acides gras oméga-3 en font un produit incontournable, aussi bien pour la consommation directe que pour la conserverie.",
      "Nos sardines sont sélectionnées dès le débarquement, triées par calibre puis conditionnées rapidement afin de préserver leur fraîcheur, leur tenue et leur éclat argenté jusqu'à destination.",
    ],
    season: "Toute l'année, pic de mai à octobre", // TODO: confirm with client
    origin: 'Atlantique Centre-Est (zone FAO 34), côtes marocaines', // TODO: confirm with client
    availableFormats: ['Entière congelée (WR)', 'Fraîche sur glace', 'Étêtée-éviscérée-équeutée (HGT)'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '10 kg', note: 'Blocs congelés de 2 × 5 kg sous film' },
      { label: 'Carton export', weight: '20 kg', note: 'Blocs congelés, chargement conteneur' },
      { label: 'Caisse polystyrène', weight: '10 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'droplet', label: 'Oméga-3', value: 1.4, decimals: 1, unit: 'g / 100 g', detail: 'EPA et DHA naturellement présents' },
      { icon: 'flame', label: 'Protéines', value: 21, unit: 'g / 100 g', detail: 'Protéines complètes de haute qualité' },
      { icon: 'sparkles', label: 'Vitamine D', detail: 'Source naturelle de vitamine D' },
      { icon: 'shield-check', label: 'Calcium', detail: 'Apport élevé lorsque les arêtes sont consommées' },
    ], // TODO: confirm with client
    culinaryUses: ['Grillée au barbecue', 'Conserverie', 'Marinée', 'Boulettes et tajine', 'Friture', 'Farcie au four'],
    image: mainImage('sardines', 'Sardines entières fraîches au dos bleu-vert et au ventre argenté'),
    gallery: [
      photo('gallery/sardines', 'Lot de sardines entières fraîches, vue de dessus'),
      photo('gallery/sardines-hgt', 'Sardines étêtées, éviscérées et équeutées (HGT) prêtes au conditionnement'),
      sceneBoat(),
    ],
    seoTitle: 'Sardines du Maroc (Sardina pilchardus) | JAG INNOV',
    seoDescription:
      "Sardines de l'Atlantique marocain riches en oméga-3, fraîches ou congelées. JAG INNOV exporte des sardines triées par calibre, avec une traçabilité complète.",
  },
  {
    id: 2,
    slug: 'anchois',
    nameFr: 'Anchois',
    nameEn: 'European anchovy',
    scientificName: 'Engraulis encrasicolus',
    category: 'petits-pelagiques',
    featured: true,
    shortDescription: 'Petit poisson gras, saveur intense et bienfaits nutritionnels.',
    longDescription: [
      "L'anchois est un petit poisson pélagique à la saveur puissante, prisé par les industries de la salaison et de la marinade comme par la restauration. Sa chair délicate demande une manipulation rapide et soignée.",
      "Nous travaillons l'anchois avec une chaîne du froid maîtrisée dès la capture, pour garantir une texture ferme et un goût intact, prêts pour la transformation ou la vente directe.",
    ],
    season: 'Printemps et été', // TODO: confirm with client
    origin: 'Atlantique Centre-Est (zone FAO 34), côtes marocaines', // TODO: confirm with client
    availableFormats: ['Entier congelé (WR)', 'Frais sur glace', 'Destiné à la salaison'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '10 kg', note: 'Blocs congelés de 2 × 5 kg' },
      { label: 'Caisse polystyrène', weight: '8 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'droplet', label: 'Oméga-3', value: 1.5, decimals: 1, unit: 'g / 100 g', detail: 'Riche en acides gras essentiels' },
      { icon: 'flame', label: 'Protéines', value: 20, unit: 'g / 100 g', detail: 'Excellente densité protéique' },
      { icon: 'sparkles', label: 'Sélénium', detail: 'Contribue à la protection des cellules' },
    ], // TODO: confirm with client
    culinaryUses: ['Salaison', 'Anchois marinés', 'Friture', 'Pizzas et tartes', 'Sauces et condiments'],
    image: mainImage('anchois', 'Anchois entiers frais au corps fin et à la bande latérale argentée'),
    gallery: [
      photo('gallery/anchois', 'Anchois frais en vrac, vue de dessus'),
      photo('gallery/anchois-caisse', 'Caisse d’anchois fraîchement débarqués'),
      sceneOcean(),
    ],
    seoTitle: 'Anchois de l’Atlantique (Engraulis encrasicolus) | JAG INNOV',
    seoDescription:
      "Anchois de l'Atlantique frais ou congelés pour la salaison, la marinade et la restauration. JAG INNOV assure une chaîne du froid maîtrisée de la pêche à l'export.",
  },
  {
    id: 3,
    slug: 'sardinelles',
    nameFr: 'Sardinelle / Allache',
    nameEn: 'Round and flat sardinella',
    scientificName: 'Sardinella aurita / Sardinella maderensis',
    category: 'petits-pelagiques',
    featured: false,
    shortDescription: "Sardinelle ronde et eba, les deux principales espèces de sardinelles des eaux côtières d'Afrique de l'Ouest.",
    longDescription: [
      "En Afrique de l'Ouest, les termes sardinelle ronde et eba désignent les deux principales espèces de sardinelles qui cohabitent dans les eaux côtières : Sardinella aurita et Sardinella maderensis. Au Maroc, on l'appelle aussi allache. Très appréciée sur les marchés africains, elle se consomme fraîche, fumée, braisée ou frite.",
      "Grâce à nos hubs en Mauritanie et au Sénégal, nous suivons ces espèces au plus près des zones de pêche et organisons leur expédition vers les marchés d'Afrique de l'Ouest et au-delà.",
    ],
    season: "Toute l'année selon les zones de pêche", // TODO: confirm with client
    origin: 'Côtes de Mauritanie et du Sénégal (zone FAO 34)', // TODO: confirm with client
    availableFormats: ['Entière congelée (WR)', 'Congelée en bloc'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '20 kg', note: 'Blocs congelés, chargement conteneur' },
      { label: 'Carton export', weight: '25 kg', note: 'Format marchés africains' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'flame', label: 'Protéines', value: 20, unit: 'g / 100 g', detail: 'Source de protéines abordable' },
      { icon: 'droplet', label: 'Oméga-3', value: 1.1, decimals: 1, unit: 'g / 100 g', detail: 'Acides gras bénéfiques' },
      { icon: 'shield-check', label: 'Minéraux', detail: 'Phosphore, fer et calcium' },
    ], // TODO: confirm with client
    culinaryUses: ['Fumage', 'Friture', 'Braisée', 'Sauces et ragoûts', 'Séchage'],
    image: mainImage('sardinelles', 'Sardinelles entières fraîches, robe argentée et reflets dorés'),
    gallery: [
      photo('gallery/sardinelles', 'Lot de sardinelles (allache) fraîchement débarquées'),
      sceneBoat(),
      sceneOcean(),
    ],
    seoTitle: "Sardinelle / Allache, ronde et eba d'Afrique de l'Ouest | JAG INNOV",
    seoDescription:
      "Sardinelle ronde et eba (allache), Sardinella aurita et maderensis, pêchées en Mauritanie et au Sénégal. JAG INNOV livre l'Afrique de l'Ouest et l'international.",
  },
  {
    id: 4,
    slug: 'maquereau',
    nameFr: 'Maquereau',
    nameEn: 'Atlantic chub mackerel',
    scientificName: 'Scomber colias',
    category: 'petits-pelagiques',
    featured: true,
    shortDescription: 'Poisson bleu à chair ferme, savoureux et riche en nutriments.',
    longDescription: [
      "Reconnaissable à son dos zébré, le maquereau est un poisson bleu à la chair ferme et savoureuse. Il se prête aussi bien à la grillade qu'à la conserverie, au fumage ou aux préparations en escabèche.",
      "Sa richesse en oméga-3 et en vitamine B12 en fait un produit recherché sur de nombreux marchés. Nous l'expédions frais ou congelé selon les besoins de nos clients.",
    ],
    season: "Toute l'année, abondant de l'automne au printemps", // TODO: confirm with client
    origin: 'Atlantique Centre-Est (zone FAO 34), côtes marocaines', // TODO: confirm with client
    availableFormats: ['Entier congelé (WR)', 'Frais sur glace', 'Congelé IQF'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '10 kg', note: 'Blocs congelés de 2 × 5 kg' },
      { label: 'Carton export', weight: '20 kg', note: 'Blocs congelés, chargement conteneur' },
      { label: 'Caisse polystyrène', weight: '10 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'droplet', label: 'Oméga-3', value: 2.5, decimals: 1, unit: 'g / 100 g', detail: 'Parmi les poissons les plus riches' },
      { icon: 'flame', label: 'Protéines', value: 19, unit: 'g / 100 g', detail: 'Chair ferme et nourrissante' },
      { icon: 'sparkles', label: 'Vitamine B12', detail: 'Contribue au fonctionnement du système nerveux' },
      { icon: 'heart', label: 'Santé cardiovasculaire', detail: 'Acides gras favorables au cœur' },
    ], // TODO: confirm with client
    culinaryUses: ['Grillé', 'Conserverie', 'Fumé', 'Escabèche', 'Au four', 'Rillettes'],
    image: mainImage('maquereau', 'Maquereaux entiers au dos zébré, rangés dans une caisse'),
    gallery: [
      photo('gallery/maquereau', 'Caisse de maquereaux entiers frais'),
      sceneBoat(),
      sceneOcean(),
    ],
    seoTitle: 'Maquereau de l’Atlantique (Scomber colias) | JAG INNOV',
    seoDescription:
      "Maquereau Scomber colias de l'Atlantique, frais ou congelé, à chair ferme et riche en oméga-3. JAG INNOV exporte depuis le Maroc avec une traçabilité complète.",
  },
  {
    id: 5,
    slug: 'chinchard',
    nameFr: 'Chinchard',
    nameEn: 'Atlantic horse mackerel',
    scientificName: 'Trachurus trachurus',
    category: 'petits-pelagiques',
    featured: true,
    shortDescription: "Poisson pélagique très présent dans les eaux de l'Atlantique.",
    longDescription: [
      "Le chinchard est un poisson pélagique abondant dans l'Atlantique, reconnaissable à sa ligne latérale marquée de scutelles. Sa chair maigre et savoureuse convient à de nombreuses préparations.",
      "Très demandé en Afrique comme en Europe, il est expédié entier congelé ou frais. Nous assurons un tri rigoureux par calibre pour répondre aux exigences de chaque marché.",
    ],
    season: "Toute l'année", // TODO: confirm with client
    origin: 'Atlantique Centre-Est (zone FAO 34), Maroc et Mauritanie', // TODO: confirm with client
    availableFormats: ['Entier congelé (WR)', 'Frais sur glace'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '20 kg', note: 'Blocs congelés, chargement conteneur' },
      { label: 'Caisse polystyrène', weight: '10 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'flame', label: 'Protéines', value: 19, unit: 'g / 100 g', detail: 'Bonne source de protéines' },
      { icon: 'droplet', label: 'Lipides', value: 4, unit: 'g / 100 g', detail: 'Chair relativement maigre' },
      { icon: 'shield-check', label: 'Phosphore', detail: 'Contribue au maintien d’une ossature normale' },
    ], // TODO: confirm with client
    culinaryUses: ['Grillé', 'Friture', 'Au four', 'Escabèche', 'Sauce tomate'],
    image: mainImage('chinchard', 'Chinchards entiers frais au grand œil et à la ligne latérale marquée'),
    gallery: [
      photo('gallery/chinchard', 'Lot de chinchards frais, vue de dessus'),
      photo('gallery/chinchard-caisse', 'Chinchards fraîchement débarqués en caisse'),
      sceneBoat(),
    ],
    seoTitle: 'Chinchard (Trachurus trachurus) frais et congelé | JAG INNOV',
    seoDescription:
      "Chinchard Trachurus trachurus de l'Atlantique, entier congelé ou frais, trié par calibre. JAG INNOV approvisionne l'Afrique et l'Europe depuis le Maroc et la Mauritanie.",
  },
  {
    id: 6,
    slug: 'bonite',
    nameFr: 'Bonite',
    nameEn: 'Atlantic bonito',
    scientificName: 'Sarda sarda',
    category: 'grands-pelagiques',
    featured: false,
    shortDescription: 'Poisson migrateur de la famille des Scombridés, cousin du thon, très apprécié pour sa chair.',
    longDescription: [
      'La bonite à dos rayé est un poisson migrateur de la famille des Scombridés, cousine du thon. Sa chair rosée, ferme et savoureuse est très appréciée en conserve comme en cuisine.',
      'Pêchée lors de ses passages migratoires le long des côtes atlantiques, elle est rapidement refroidie et congelée pour préserver la qualité de sa chair.',
    ],
    season: 'Saisonnière, selon les migrations (printemps et automne)', // TODO: confirm with client
    origin: 'Atlantique Centre-Est (zone FAO 34)', // TODO: confirm with client
    availableFormats: ['Entière congelée (WR)', 'Fraîche sur glace'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '20 kg', note: 'Pièces congelées individuellement' },
      { label: 'Caisse polystyrène', weight: '15 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'flame', label: 'Protéines', value: 24, unit: 'g / 100 g', detail: 'Très riche en protéines' },
      { icon: 'droplet', label: 'Oméga-3', value: 1.2, decimals: 1, unit: 'g / 100 g', detail: 'Acides gras essentiels' },
      { icon: 'sparkles', label: 'Vitamine B3', detail: 'Contribue à réduire la fatigue' },
    ], // TODO: confirm with client
    culinaryUses: ['Conserverie', 'Grillée', 'Tataki', 'Salades', 'Mi-cuit'],
    image: mainImage('bonite', 'Bonites entières au dos rayé, posées sur une bâche bleue'),
    gallery: [
      photo('gallery/bonite', 'Bonites entières fraîchement pêchées'),
      sceneOcean(),
      sceneBoat(),
    ],
    seoTitle: 'Bonite à dos rayé (Sarda sarda) | JAG INNOV',
    seoDescription:
      "Bonite à dos rayé Sarda sarda de l'Atlantique, fraîche ou congelée, à chair ferme et savoureuse. JAG INNOV l'exporte vers la conserverie et la restauration.",
  },
  {
    id: 7,
    slug: 'mulet-gris',
    nameFr: 'Mulet gris',
    nameEn: 'Flathead grey mullet',
    scientificName: 'Mugil cephalus',
    category: 'cotiers',
    featured: false,
    shortDescription: "Poisson côtier de l'Atlantique et de la Méditerranée.",
    longDescription: [
      "Le mulet gris est un poisson côtier présent dans l'Atlantique et en Méditerranée. Sa chair blanche et fine se cuisine simplement, et ses œufs sont à l'origine de la célèbre poutargue.",
      'Nous le proposons entier, frais ou congelé, avec un contrôle visuel systématique de la fraîcheur et un conditionnement adapté au transport longue distance.',
    ],
    season: "Toute l'année, pic en automne", // TODO: confirm with client
    origin: 'Côtes atlantiques du Maroc et de la Mauritanie', // TODO: confirm with client
    availableFormats: ['Entier congelé (WR)', 'Frais sur glace', 'Étêté-éviscéré (HG)'], // TODO: confirm with client
    packaging: [
      { label: 'Carton export', weight: '10 kg', note: 'Pièces congelées sous film' },
      { label: 'Caisse polystyrène', weight: '10 kg', note: 'Produit frais sous glace' },
    ], // TODO: confirm with client
    nutritionalHighlights: [
      { icon: 'flame', label: 'Protéines', value: 19, unit: 'g / 100 g', detail: 'Chair blanche et nourrissante' },
      { icon: 'droplet', label: 'Lipides', value: 4, unit: 'g / 100 g', detail: 'Poisson modérément gras' },
      { icon: 'shield-check', label: 'Potassium', detail: 'Contribue au fonctionnement musculaire' },
    ], // TODO: confirm with client
    culinaryUses: ['Grillé', 'Au four', 'Fumé', 'Poutargue', 'En papillote'],
    image: mainImage('mulet-gris', 'Mulets gris entiers à la robe argentée'),
    gallery: [
      photo('gallery/mulet-gris', 'Mulets gris entiers alignés'),
      sceneBoat(),
      sceneOcean(),
    ],
    seoTitle: 'Mulet gris (Mugil cephalus) frais et congelé | JAG INNOV',
    seoDescription:
      "Mulet gris Mugil cephalus des côtes atlantiques, frais ou congelé, à chair blanche et fine. JAG INNOV propose un conditionnement adapté à l'export longue distance.",
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, count = 3): Product[] {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category);
  return [...sameCategory, ...others].slice(0, count);
}

export function getAdjacentProducts(product: Product): { prev: Product; next: Product } {
  const index = products.findIndex((p) => p.id === product.id);
  const total = products.length;
  const prev = products[(index - 1 + total) % total] ?? product;
  const next = products[(index + 1) % total] ?? product;
  return { prev, next };
}
