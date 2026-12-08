// Pusat SEO tunggal untuk laman A Famosa.
// Semua URL mutlak dan JSON-LD mesti melalui fail ini supaya canonical
// tidak berpecah antara protokol/www.

export const SITE = 'https://portasantiagomelaka.com';

export function canonical(pathname: string): string {
  return new URL(pathname, SITE).href;
}

type FaqItem = { q: string; a: string };

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

export function webPageSchema(url: string, name: string, description: string, inLanguage: string, attraction = 'Porta de Santiago (A Famosa)') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    name,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: 'Porta de Santiago (A Famosa) Melaka', url: SITE },
    about: { '@type': 'TouristAttraction', name: attraction },
    inLanguage,
  };
}
