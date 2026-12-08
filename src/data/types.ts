// Model data bersama untuk laman topik A Famosa (ms / en / zh).

export type Locale = 'ms' | 'en' | 'zh';
export const LOCALES: Locale[] = ['ms', 'en', 'zh'];
export const DEFAULT_LOCALE: Locale = 'ms';

export type Cluster = 'history' | 'visit' | 'food' | 'nearby' | 'itinerary';

// Kandungan satu topik dalam satu bahasa.
export interface TopicContent {
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  sections: { heading: string; body: string }[];
  faq: { q: string; a: string }[];
  updated: string;
  attraction?: {
    background: string;
    viewpoint: string;
    route: string[];
    responsibility: { name: string; source: string; role?: 'contact' };
  };
  visit?: {
    address: string;
    query: string;
    operator?: string;
    hours?: string;
    admission?: string;
    transport: string;
    source: string;
    rating?: { score: number; count: number; checked: string };
  };
}

// Metadata bahasa-neutral untuk satu topik (slug sama merentasi ketiga-tiga bahasa).
export interface TopicDef {
  slug: string;
  cluster: Cluster;
  image: string;
  related: string[];
}
