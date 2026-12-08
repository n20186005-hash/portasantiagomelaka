// Pusat data untuk 36 topik panjang (long-tail) A Famosa / Porta de Santiago.
// Memisahkan metadata bahasa-neutral (TopicDef) daripada kandungan setiap bahasa
// (TopicContent dalam src/data/content/{ms,en,zh}.ts).
//
// URLs: /topic/{slug}/, /en/topic/{slug}/ and /zh/topic/{slug}/.

import type { Locale, Cluster, TopicDef, TopicContent } from './types';
export type { Locale, Cluster, TopicDef, TopicContent } from './types';
import { msContent } from './content/ms';
import { enContent } from './content/en';
import { attractionDefs, attractionContent } from './attractions';
import { zhContent } from './content/zh';

// Label kluster dalam tiga bahasa.
export const CLUSTER_LABELS: Record<Locale, Record<Cluster, string>> = {
  ms: {
    history: 'Sejarah & Seni Bina',
    visit: 'Rancang Lawatan',
    food: 'Makan & Kafe',
    nearby: 'Tarikan Berdekatan',
    itinerary: 'Rancangan Perjalanan',
  },
  en: {
    history: 'History & Architecture',
    visit: 'Plan Your Visit',
    food: 'Food & Cafés',
    nearby: 'Nearby Attractions',
    itinerary: 'Itineraries',
  },
  zh: {
    history: '历史与建筑',
    visit: '游览规划',
    food: '美食与咖啡',
    nearby: '周边景点',
    itinerary: '行程推荐',
  },
};

// UI 字符串（导航/页脚/区块标题），三语文案集中于此，避免语言混淆。
export const UI: Record<Locale, {
  home: string;
  logoAria: string;
  navMain: string;
  langSwitch: string;
  disclaimer: string;
  credits: string;
  addressPrefix: string;
  plusCodeLabel: string;
  ratingLabel: string;
  ratingSyncLabel: string;
  sourcesTitle: string;
  breadcrumbAria: string;
  relatedSearches: string;
  faqTitle: string;
  relatedTitle: string;
  ogImageAlt: string;
  heroFactsAria: string;
  timelineAria: string;
  portaAlt: string;
  asamAlt: string;
}> = {
  ms: {
    home: 'Utama',
    logoAria: 'ke laman utama',
    navMain: 'Navigasi utama',
    langSwitch: 'Bahasa',
    disclaimer:
      'Laman panduan pelawat ini tidak rasmi dan tidak mewakili pengurusan A Famosa, agensi kerajaan atau mana-mana badan warisan.',
    credits:
      'Foto tempatan: A Famosa oleh Matthias Bethke, CC BY-SA 4.0; Porta de Santiago dan Gereja St. Paul oleh Gryffindor, CC BY-SA 3.0; Dataran Belanda oleh Vmenkov, CC BY-SA 2.5; Asam Pedas Ikan Pari oleh Elly Suhailee, CC BY-SA 4.0. Sumber: Wikimedia Commons. Imej telah dikecilkan dan ditukar format untuk web.',
    addressPrefix: 'Alamat',
    plusCodeLabel: 'kod plus',
    ratingLabel: 'ulasan Google',
    ratingSyncLabel: 'disemak daripada Google Maps',
    sourcesTitle: 'Sumber rasmi & rujukan luar',
    breadcrumbAria: 'Sekilas laluan',
    relatedSearches: 'Carian berkaitan',
    faqTitle: 'Soalan lazim',
    relatedTitle: 'Panduan berkaitan',
    ogImageAlt: 'Gerbang batu Porta de Santiago, baki kubu A Famosa di Banda Hilir, Melaka',
    heroFactsAria: 'Maklumat ringkas',
    timelineAria: 'Garis masa ringkas A Famosa',
    portaAlt: 'Porta de Santiago, bahagian gerbang A Famosa yang masih kekal',
    asamAlt: 'Hidangan asam pedas ikan pari, makanan yang terkenal di Melaka',
  },
  en: {
    home: 'Home',
    logoAria: 'to home page',
    navMain: 'Main navigation',
    langSwitch: 'Language',
    disclaimer:
      'This visitor-guide site is unofficial and does not represent the management of A Famosa, any government agency, or any heritage body.',
    credits:
      'Local photos: A Famosa by Matthias Bethke, CC BY-SA 4.0; Porta de Santiago and St. Paul’s Church by Gryffindor, CC BY-SA 3.0; Dutch Square by Vmenkov, CC BY-SA 2.5; Asam Pedas Ikan Pari by Elly Suhailee, CC BY-SA 4.0. Source: Wikimedia Commons. Images resized and reformatted for the web.',
    addressPrefix: 'Address',
    plusCodeLabel: 'plus code',
    ratingLabel: 'Google reviews',
    ratingSyncLabel: 'verified from Google Maps',
    sourcesTitle: 'Official sources & external references',
    breadcrumbAria: 'Breadcrumb',
    relatedSearches: 'Related searches',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Related guides',
    ogImageAlt: 'Stone gateway of Porta de Santiago, the remaining wall of A Famosa in Banda Hilir, Melaka',
    heroFactsAria: 'Quick facts',
    timelineAria: 'Brief A Famosa timeline',
    portaAlt: 'Porta de Santiago, the remaining gateway of A Famosa',
    asamAlt: 'Asam pedas stingray, a popular dish in Melaka',
  },
  zh: {
    home: '首页',
    logoAria: '返回首页',
    navMain: '主导航',
    langSwitch: '语言',
    disclaimer:
      '本站为游客指南性质的非官方网站，不代表 A Famosa 管理方、任何政府机构或遗产组织的立场。',
    credits:
      '本地照片：A Famosa 由 Matthias Bethke 拍摄，CC BY-SA 4.0；Porta de Santiago 与圣保罗教堂由 Gryffindor 拍摄，CC BY-SA 3.0；荷兰红场由 Vmenkov 拍摄，CC BY-SA 2.5；Asam Pedas Ikan Pari 由 Elly Suhailee 拍摄，CC BY-SA 4.0。来源：维基共享资源。图片已缩放并转格式以供网页使用。',
    addressPrefix: '地址',
    plusCodeLabel: '加号码',
    ratingLabel: '条 Google 评价',
    ratingSyncLabel: '经 Google 地图核对',
    sourcesTitle: '官方来源与外部参考',
    breadcrumbAria: '面包屑导航',
    relatedSearches: '相关搜索',
    faqTitle: '常见问题',
    relatedTitle: '相关指南',
    ogImageAlt: 'Porta de Santiago 石质城门，马六甲 Banda Hilir 的 A Famosa 残余城墙',
    heroFactsAria: '简要信息',
    timelineAria: 'A Famosa 简史时间线',
    portaAlt: 'Porta de Santiago，A Famosa 残存的城门',
    asamAlt: '亚参巴哨魟鱼，马六甲知名料理',
  },
};

// Pautan sumber luaran. Label ditempatkan dalam tiga bahasa supaya tidak berlaku
// kekeliruan bahasa pada footer (nama rasmi institusi kekal dalam bentuk asalnya).
export const SOURCES: { url: string; label: Record<Locale, string> }[] = [
  {
    url: 'https://maps.app.goo.gl/GoR1cJtJjNYFLbq9A',
    label: {
      ms: 'Google Maps — A Famosa / Porta de Santiago',
      en: 'Google Maps — A Famosa / Porta de Santiago',
      zh: 'Google 地图 — A Famosa / Porta de Santiago',
    },
  },
  {
    url: 'https://www.mbmb.gov.my/ms/pelancongan/destinasi-menarik',
    label: {
      ms: 'Majlis Bandaraya Melaka Bersejarah (MBMB)',
      en: 'Melaka Historic City Council (MBMB)',
      zh: '马六甲历史城市政厅 (MBMB)',
    },
  },
  {
    url: 'https://ebrochures.malaysia.travel/en/malaysia-travel-guide/melaka/',
    label: {
      ms: 'Tourism Malaysia — panduan Melaka',
      en: 'Tourism Malaysia — Melaka guide',
      zh: '马来西亚旅游局 — 马六甲指南',
    },
  },
  {
    url: 'https://bas.my/basmymelaka.php',
    label: {
      ms: 'BAS.MY Melaka',
      en: 'BAS.MY Melaka',
      zh: 'BAS.MY 马六甲',
    },
  },
  {
    url: 'https://www.melaka.gov.my/',
    label: {
      ms: 'Portal Rasmi Kerajaan Negeri Melaka',
      en: 'Official Portal of the Melaka State Government',
      zh: '马六甲州政府官方网站',
    },
  },
  {
    url: 'https://whc.unesco.org/en/list/1223',
    label: {
      ms: 'UNESCO — Melaka & George Town',
      en: 'UNESCO — Melaka & George Town',
      zh: '联合国教科文组织 — 马六甲与乔治市',
    },
  },
];

const I = '/images';

// Pendaftaran topik bahasa-neutral (slug seragam merentas ketiga-tiga bahasa).
export const TOPIC_DEFS: TopicDef[] = [
  // ===================== HISTORY (8) =====================
  { slug: 'sejarah-a-famosa', cluster: 'history', image: `${I}/porta-de-santiago.webp`, related: ['siapa-bina-a-famosa', 'porta-de-santiago', 'runtuhan-a-famosa', 'bukit-st-paul'] },
  { slug: 'siapa-bina-a-famosa', cluster: 'history', image: `${I}/porta-de-santiago.webp`, related: ['sejarah-a-famosa', 'porta-de-santiago', 'a-famosa-belanda-british'] },
  { slug: 'porta-de-santiago', cluster: 'history', image: `${I}/porta-de-santiago.webp`, related: ['sejarah-a-famosa', 'siapa-bina-a-famosa', 'bukit-st-paul', 'jalan-ke-dutch-square'] },
  { slug: 'runtuhan-a-famosa', cluster: 'history', image: `${I}/porta-de-santiago.webp`, related: ['sejarah-a-famosa', 'porta-de-santiago', 'a-famosa-belanda-british'] },
  { slug: 'a-famosa-belanda-british', cluster: 'history', image: `${I}/dutch-square.webp`, related: ['sejarah-a-famosa', 'runtuhan-a-famosa', 'stadthuys-christ-church', 'dutch-square'] },
  { slug: 'seni-bina-kubu-portugis', cluster: 'history', image: `${I}/porta-de-santiago.webp`, related: ['porta-de-santiago', 'sejarah-a-famosa', 'melaka-unesco'] },
  { slug: 'bukit-st-paul', cluster: 'history', image: `${I}/st-paul-church.webp`, related: ['gereja-st-paul', 'porta-de-santiago', 'sejarah-a-famosa', 'jalan-ke-dutch-square'] },
  { slug: 'melaka-unesco', cluster: 'history', image: `${I}/dutch-square.webp`, related: ['sejarah-a-famosa', 'stadthuys-christ-church', 'jalan-ke-dutch-square'] },

  // ===================== VISIT (9) =====================
  { slug: 'waktu-buka-a-famosa', cluster: 'visit', image: `${I}/porta-de-santiago.webp`, related: ['tiket-a-famosa', 'masa-terbaik-a-famosa', 'cara-ke-a-famosa'] },
  { slug: 'cara-ke-a-famosa', cluster: 'visit', image: `${I}/a-famosa-hero.webp`, related: ['tempat-letak-kereta-a-famosa', 'masa-terbaik-a-famosa', 'jalan-ke-dutch-square'] },
  { slug: 'tempat-letak-kereta-a-famosa', cluster: 'visit', image: `${I}/a-famosa-hero.webp`, related: ['cara-ke-a-famosa', 'masa-terbaik-a-famosa', 'waktu-buka-a-famosa'] },
  { slug: 'masa-terbaik-a-famosa', cluster: 'visit', image: `${I}/a-famosa-hero.webp`, related: ['cuaca-melaka', 'a-famosa-hujan', 'cara-ke-a-famosa'] },
  { slug: 'a-famosa-bersama-keluarga', cluster: 'visit', image: `${I}/a-famosa-hero.webp`, related: ['akses-oku-a-famosa', 'keluarga-hujung-minggu-melaka', 'menara-taming-sari'] },
  { slug: 'akses-oku-a-famosa', cluster: 'visit', image: `${I}/porta-de-santiago.webp`, related: ['a-famosa-bersama-keluarga', 'jalan-ke-dutch-square', 'masa-terbaik-a-famosa'] },
  { slug: 'a-famosa-hujan', cluster: 'visit', image: `${I}/dutch-square.webp`, related: ['muzium-samudera', 'istana-kesultanan-melaka', 'masa-terbaik-a-famosa'] },
  { slug: 'tiket-a-famosa', cluster: 'visit', image: `${I}/porta-de-santiago.webp`, related: ['waktu-buka-a-famosa', 'muzium-samudera', 'menara-taming-sari'] },
  { slug: 'cuaca-melaka', cluster: 'visit', image: `${I}/a-famosa-hero.webp`, related: ['masa-terbaik-a-famosa', 'a-famosa-hujan', 'cara-ke-a-famosa'] },

  // ===================== FOOD (6) =====================
  { slug: 'masakan-nyonya', cluster: 'food', image: `${I}/asam-pedas.webp`, related: ['ayam-bebola-nasi', 'cenderahati-kuih-nyonya', 'jonker-street-makan', 'kafe-dutch-square'] },
  { slug: 'ayam-bebola-nasi', cluster: 'food', image: `${I}/asam-pedas.webp`, related: ['masakan-nyonya', 'jonker-street-makan', 'cenderahati-kuih-nyonya'] },
  { slug: 'kafe-dutch-square', cluster: 'food', image: `${I}/dutch-square.webp`, related: ['dutch-square', 'jonker-street-makan', 'masakan-nyonya'] },
  { slug: 'satay-celup', cluster: 'food', image: `${I}/asam-pedas.webp`, related: ['jonker-street-makan', 'masakan-nyonya', 'ayam-bebola-nasi'] },
  { slug: 'cenderahati-kuih-nyonya', cluster: 'food', image: `${I}/asam-pedas.webp`, related: ['jonker-street-makan', 'jonker-walk', 'masakan-nyonya'] },
  { slug: 'jonker-street-makan', cluster: 'food', image: `${I}/asam-pedas.webp`, related: ['jonker-walk', 'cenderahati-kuih-nyonya', 'satay-celup'] },

  // ===================== NEARBY (9) =====================
  { slug: 'jalan-ke-dutch-square', cluster: 'nearby', image: `${I}/dutch-square.webp`, related: ['dutch-square', 'stadthuys-christ-church', 'gereja-st-paul', 'porta-de-santiago', 'pasar-bridge', 'hang-tuah-bridge'] },
  { slug: 'gereja-st-paul', cluster: 'nearby', image: `${I}/st-paul-church.webp`, related: ['bukit-st-paul', 'porta-de-santiago', 'dutch-square'] },
  { slug: 'stadthuys-christ-church', cluster: 'nearby', image: `${I}/dutch-square.webp`, related: ['dutch-square', 'jalan-ke-dutch-square', 'a-famosa-belanda-british'] },
  { slug: 'dutch-square', cluster: 'nearby', image: `${I}/dutch-square.webp`, related: ['stadthuys-christ-church', 'jalan-ke-dutch-square', 'jonker-walk'] },
  { slug: 'muzium-samudera', cluster: 'nearby', image: `${I}/dutch-square.webp`, related: ['a-famosa-hujan', 'istana-kesultanan-melaka', 'melaka-unesco'] },
  { slug: 'istana-kesultanan-melaka', cluster: 'nearby', image: `${I}/porta-de-santiago.webp`, related: ['muzium-samudera', 'melaka-unesco', 'sejarah-a-famosa'] },
  { slug: 'menara-taming-sari', cluster: 'nearby', image: `${I}/a-famosa-hero.webp`, related: ['a-famosa-bersama-keluarga', 'tiket-a-famosa', 'sehari-budaya-melaka'] },
  { slug: 'jonker-walk', cluster: 'nearby', image: `${I}/asam-pedas.webp`, related: ['jonker-street-makan', 'dutch-square', 'sehari-budaya-melaka'] },
  { slug: 'muzium-baba-nyonya', cluster: 'nearby', image: `${I}/asam-pedas.webp`, related: ['masakan-nyonya', 'jonker-walk', 'melaka-unesco'] },

  ...attractionDefs,

  // ===================== ITINERARY (4) =====================
  { slug: 'separuh-hari-banda-hilir', cluster: 'itinerary', image: `${I}/a-famosa-hero.webp`, related: ['jalan-ke-dutch-square', 'gereja-st-paul', 'jonker-walk', 'tiket-a-famosa', 'pasar-bridge', 'hang-tuah-bridge', 'kampung-chetti', 'chetti-museum'] },
  { slug: 'sehari-budaya-melaka', cluster: 'itinerary', image: `${I}/dutch-square.webp`, related: ['separuh-hari-banda-hilir', 'muzium-samudera', 'jonker-walk', 'masa-terbaik-a-famosa'] },
  { slug: 'melaka-2-hari-dari-kl', cluster: 'itinerary', image: `${I}/a-famosa-hero.webp`, related: ['sehari-budaya-melaka', 'cara-ke-a-famosa', 'masakan-nyonya'] },
  { slug: 'keluarga-hujung-minggu-melaka', cluster: 'itinerary', image: `${I}/a-famosa-hero.webp`, related: ['a-famosa-bersama-keluarga', 'menara-taming-sari', 'sehari-budaya-melaka'] },
];

const CONTENT: Record<Locale, Record<string, TopicContent>> = {
  ms: { ...msContent, ...attractionContent.ms },
  en: { ...enContent, ...attractionContent.en },
  zh: { ...zhContent, ...attractionContent.zh },
};

export function getTopicDef(slug: string): TopicDef | undefined {
  return TOPIC_DEFS.find((d) => d.slug === slug);
}

export function getContent(slug: string, locale: Locale): TopicContent | undefined {
  return CONTENT[locale]?.[slug];
}

export function localePath(locale: Locale, slug: string): string {
  return `${locale === 'ms' ? '' : `/${locale}`}/topic/${slug}/`;
}

export function topicsByCluster(cluster: Cluster): TopicDef[] {
  return TOPIC_DEFS.filter((d) => d.cluster === cluster);
}
