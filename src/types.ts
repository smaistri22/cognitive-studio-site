// Une offre : un des cinq axes, ou le cabinet complet
export interface ServiceTier {
  id: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  result: string;
}

// Une prestation à la carte
export interface ServiceOption {
  name: string;
  detail: string;
  price: string;
}

export interface CorePillar {
  letter: 'C' | 'O' | 'R' | 'E';
  word: string;
  subtitle: string;
  description: string;
  businessApplication: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'tarifs' | 'methode';
}

export interface ComparisonRow {
  aspect: string;
  traditional: string;
  cognitiveStudio: string;
  advantage: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  metric: string;
  rating?: number;
  source?: string;
  verified?: boolean;
  date?: string;
}

export interface ReferenceItem {
  client: string;
  sector: string;
  work: string;
  url?: string;
}
