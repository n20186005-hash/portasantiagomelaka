import type { Locale, TopicContent } from './types';

const tourism = 'https://www.malaysia.travel/explore/museums-in-melaka';
const cityGuide = 'https://ebrochures.malaysia.travel/en/malaysia-travel-guide/melaka/';
const visits = {
  'porta-de-santiago': ['Porta de Santiago', 'Jalan Kota', cityGuide],
  'bukit-st-paul': ['St Paul’s Hill', 'Jalan Kota', cityGuide],
  'gereja-st-paul': ['St Paul’s Church', 'Jalan Kota', cityGuide],
  'stadthuys-christ-church': ['The Stadthuys', 'Jalan Gereja', cityGuide],
  'dutch-square': ['Dutch Square (Red Square)', 'Jalan Gereja', cityGuide],
  'muzium-samudera': ['Muzium Samudera (Flor de la Mar)', 'Jalan Quayside', tourism],
  'istana-kesultanan-melaka': ['Melaka Sultanate Palace Museum', 'Jalan Kota', tourism],
  'menara-taming-sari': ['Menara Taming Sari', 'Jalan Merdeka', 'https://www.menaratamingsari.com/shop/'],
  'jonker-walk': ['Jonker Walk', 'Jalan Hang Jebat', cityGuide],
  'muzium-baba-nyonya': ['Baba & Nyonya Heritage Museum', 'Jalan Tun Tan Cheng Lock', 'https://www.babanyonyamuseum.com/ticket/'],
} satisfies Record<string, [string, string, string]>;

const bySlug: Record<string, [string, string, string]> = visits;
const museums = new Set(['muzium-samudera', 'istana-kesultanan-melaka']);
const index: Record<Locale, number> = { ms: 0, en: 1, zh: 2 };

export function existingVisit(slug: string, locale: Locale): TopicContent['visit'] {
  const place = bySlug[slug];
  if (!place) return;
  const [query, street, source] = place;
  const i = index[locale];
  const transport = [
    `Dari kawasan warisan Banda Hilir, ikut laluan pejalan kaki ke ${street} dan semak pintu masuk pada peta.`,
    `From Banda Hilir’s heritage quarter, use the pedestrian route to ${street} and locate the entrance on the map.`,
    `从怡力历史街区沿步行路线到 ${street}，再按地图找入口。`,
  ][i];
  const operator = museums.has(slug)
    ? ['Perbadanan Muzium Melaka (PERZIM)', 'Melaka Museums Corporation (PERZIM)', '马六甲博物馆机构（PERZIM）'][i]
    : slug === 'menara-taming-sari' ? 'Menara Taming Sari' : undefined;
  const hours = slug === 'menara-taming-sari'
    ? ['Hari biasa 09:00–22:00; hujung minggu dan cuti umum 09:00–23:00.', 'Weekdays 09:00–22:00; weekends and public holidays 09:00–23:00.', '平日 09:00–22:00，周末及公假 09:00–23:00。'][i]
    : undefined;
  const admission = slug === 'menara-taming-sari'
    ? ['Semak tambang mengikut kategori dan sesi melalui laman tiket.', 'See the ticket page for fares by category and session.', '票价按游客类别和时段划分，详见购票页。'][i]
    : undefined;
  const rating = slug === 'porta-de-santiago' ? { score: 4.4, count: 19768, checked: '2026-10-19' } : undefined;
  return { query, rating, address: `${street}, Melaka`, source, transport, operator, hours, admission };
}
