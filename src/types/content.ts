import type { IconName } from '@/components/ui/Icon';

export interface ResponsiveImage {
  src: string;
  srcSmall?: string;
  smallWidth?: number;
  width: number;
  height: number;
  alt: string;
}

export interface FeatureItem {
  icon: IconName;
  title: string;
  text: string;
}

export interface NavItem {
  label: string;
  to: string;
  section?: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Hub {
  id: string;
  country: string;
  city: string;
  role: string;
  description: string;
  lon: number;
  lat: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  placeholder: boolean;
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
}
