import type { Hub } from '@/types/content';

// TODO: confirm with client (villes exactes et rôle de chaque hub)
export const hubs: Hub[] = [
  {
    id: 'maroc',
    country: 'Maroc',
    city: 'Temara',
    role: 'Siège et direction commerciale',
    description: 'Pilotage des ventes, de la qualité et de la logistique export vers plus de 15 pays.',
    lon: -6.91,
    lat: 33.93,
  },
  {
    id: 'mauritanie',
    country: 'Mauritanie',
    city: 'Nouadhibou',
    role: 'Hub d’approvisionnement',
    description: 'Suivi des débarquements, tri et préparation des lots au plus près des zones de pêche.',
    lon: -17.03,
    lat: 20.94,
  },
  {
    id: 'senegal',
    country: 'Sénégal',
    city: 'Dakar',
    role: 'Hub logistique Afrique de l’Ouest',
    description: 'Collecte, consolidation et expédition maritime, terrestre et aérienne vers la sous-région.',
    lon: -17.44,
    lat: 14.69,
  },
];
