import { visitorGuide } from '../data/visitor-guide';
import { existingVisit } from '../data/existing-visits';
import { SITE, canonical, faqSchema, breadcrumbSchema, webPageSchema } from './seo';
import {
  getTopicDef,
  getContent,
  localePath,
  CLUSTER_LABELS,
  type Locale,
  type Cluster,
} from '../data/topics';

const HOME_LABEL: Record<Locale, string> = { ms: 'Utama', en: 'Home', zh: '首页' };
const IN_LANGUAGE: Record<Locale, string> = { ms: 'ms-MY', en: 'en', zh: 'zh-Hans' };
const HTML_LANG: Record<Locale, string> = { ms: 'ms-MY', en: 'en', zh: 'zh-Hans' };
const OG_LOCALE: Record<Locale, string> = { ms: 'ms_MY', en: 'en_US', zh: 'zh_CN' };

export interface TopicPageData {
  def: import('../data/types').TopicDef;
  content: import('../data/types').TopicContent;
  path: string;
  jsonLd: unknown[];
  alternates: { hreflang: string; href: string }[];
  langSwitch: { code: Locale; label: string; href: string }[];
  htmlLang: string;
  ogLocale: string;
  inLanguage: string;
}

export function buildTopic(locale: Locale, slug: string): TopicPageData | null {
  const def = getTopicDef(slug);
  if (!def) return null;
  const content = getContent(slug, locale);
  if (!content) return null;

  const path = localePath(locale, slug);
  const canon = canonical(path);
  const clusterLabel: Record<Cluster, string> = CLUSTER_LABELS[locale];

  const homePath = locale === 'ms' ? '/' : `/${locale}/`;
  const crumbs = [
    { name: HOME_LABEL[locale], path: homePath },
    { name: clusterLabel[def.cluster], path: `${homePath}#panduan-${def.cluster}` },
    { name: content.h1, path },
  ];

  const visit = content.visit ?? existingVisit(slug, locale);
  const guide = visitorGuide(slug, locale, content, visit);
  const pageSchema = slug === 'separuh-hari-banda-hilir' ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.h1,
    description: content.metaDescription,
    mainEntityOfPage: canon,
    image: canonical(def.image),
    inLanguage: IN_LANGUAGE[locale],
    dateModified: content.updated,
  } : webPageSchema(canon, content.h1, content.metaDescription, IN_LANGUAGE[locale], visit?.query);
  const jsonLd = [
    pageSchema,
    breadcrumbSchema(crumbs),
    faqSchema(guide?.faq ?? content.faq),
  ];

  const alternates = [
    { hreflang: 'ms-MY', href: canonical(localePath('ms', slug)) },
    { hreflang: 'en', href: canonical(localePath('en', slug)) },
    { hreflang: 'zh-Hans', href: canonical(localePath('zh', slug)) },
    { hreflang: 'x-default', href: canonical(localePath('ms', slug)) },
  ];

  const langLabels: Record<Locale, string> = { ms: 'Bahasa', en: 'English', zh: '中文' };
  const langSwitch = (['ms', 'en', 'zh'] as Locale[]).map((code) => ({
    code,
    label: langLabels[code],
    href: canonical(localePath(code, slug)),
  }));

  return {
    def,
    content,
    path,
    jsonLd,
    alternates,
    langSwitch,
    htmlLang: HTML_LANG[locale],
    ogLocale: OG_LOCALE[locale],
    inLanguage: IN_LANGUAGE[locale],
  };
}

export { SITE };
