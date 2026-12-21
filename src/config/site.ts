export const site = {
  name: 'JAG INNOV',
  // TODO: confirm with client (domaine définitif)
  url: 'https://jaginnov.com',
  email: 'sales@jaginnov.com',
  phone: '+212 6 05 23 09 91',
  phoneHref: '+212605230991',
  city: 'Temara',
  country: 'Maroc',
  countryCode: 'MA',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Temara%2C%20Maroc',
  logoPath: '/logo.png',
  ogImagePath: '/og-image.jpg',
  contactEndpoint: '/contact-handler.php',
} as const;

/**
 * Certifications affichées sur le site. Elles restent toutes à `false` tant que le client
 * n'a pas fourni les certificats correspondants : aucune n'est affichée publiquement.
 */
export const certifications = {
  haccp: false,
  iso22000: false,
  msc: false,
} as const;

export type CertificationKey = keyof typeof certifications;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}
