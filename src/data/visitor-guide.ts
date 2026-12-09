import { guideDetails, type Localized } from './visitor-guide-details';
import { visitorAdmission } from './visitor-admission';
import type { Locale, TopicContent } from './types';

const localeIndex: Record<Locale, number> = { ms: 0, en: 1, zh: 2 };
const kinds: Record<string, Localized> = {
  outdoor: ['Tarikan luar', 'Outdoor landmark', '户外景点'],
  worship: ['Tempat ibadat', 'Place of worship', '宗教场所'],
  museum: ['Muzium atau galeri', 'Museum or gallery', '博物馆或展馆'],
  park: ['Tarikan rekreasi', 'Recreation attraction', '休闲游览设施'],
};
const areas: Record<string, Localized> = {
  old: ['Kawasan warisan Melaka', 'Melaka heritage quarter', '马六甲历史街区'],
  river: ['Sungai Melaka dan Kampung Morten', 'Melaka River and Kampung Morten', '马六甲河与摩登村一带'],
  coast: ['Pesisir Melaka', 'Melaka waterfront', '马六甲沿海区域'],
  ayer: ['Ayer Keroh', 'Ayer Keroh', '爱极乐'],
};
const accommodation: Record<string, Localized> = {
  old: ['Menginap di sekitar Jonker Walk untuk berjalan ke tapak warisan. Jika membawa kereta, pilih penginapan dengan tempat letak kereta atau akses ke jalan utama.', 'Stay near Jonker Walk to reach the heritage sites on foot. If driving, choose accommodation with parking or access to a main road.', '想步行串游老城，可住鸡场街周边。自驾可选有停车位或可从主路驶入的住宿。'],
  river: ['Untuk berjalan di tebing pada awal pagi, pilih penginapan antara Kampung Morten dan Jalan Bendahara. Tentukan jambatan untuk pulang sebelum bertolak.', 'For an early riverside walk, stay between Kampung Morten and Jalan Bendahara. Pick your return bridge before setting out.', '想一早沿河散步，可住摩登村与 Jalan Bendahara 之间，出发前认清回程要过的桥。'],
  coast: ['Gunakan Banda Hilir sebagai pangkalan jika lawatan turut meliputi bandar lama. Untuk beberapa hentian pesisir, pilih penginapan berhampiran kawasan pantai yang hendak dilawati.', 'Use Banda Hilir as a base if your trip includes the old town. For several waterfront stops, stay near the stretch of coast you plan to visit.', '还要游览老城，可住怡力区。若主要安排海岸景点，按实际要走的海岸段选住宿。'],
  ayer: ['Menginap di Ayer Keroh jika merancang dua tarikan keluarga dalam sehari. Pilih pusat bandar untuk berjalan di kawasan warisan pada waktu malam, kemudian aturkan perjalanan pagi ke Ayer Keroh.', 'Stay in Ayer Keroh for a day with two family attractions. Choose the city centre for an evening heritage walk and arrange a ride to Ayer Keroh the following morning.', '同一天安排两处亲子景点，可住爱极乐。想在晚上逛老城，则住市中心，次日早上再搭车过去。'],
};
const typicalAccess: Record<string, Localized> = {
  outdoor: ['Rancang lawatan pada waktu siang dan gunakan laluan awam.', 'Visit in daylight and use the public paths.', '建议白天到访，沿公共通道游览。'],
  worship: ['Pilih lawatan di luar waktu ibadat. Ikut jadual pelawat di pintu masuk.', 'Visit outside worship services and follow the visitor schedule posted at the entrance.', '避开礼拜时段，入内参观按入口公布的访客安排。'],
  museum: ['Datang pada awal sesi dan rujuk maklumat pelawat di bawah untuk waktu kemasukan terakhir.', 'Arrive early in the session and use the visitor reference below for last admission.', '建议在当日参观时段前段到馆，最晚入场时间见下方游览资料。'],
  park: ['Pilih sesi siang dan peruntukkan masa antara pintu masuk dengan tarikan utama.', 'Choose a daytime visit and allow time to get from the entrance to the main exhibits.', '建议安排日间游览，留出从入口走到主要游览区的时间。'],
};
const ticketAdvice: Record<string, Localized> = {
  outdoor: ['Gunakan laluan awam. Bayaran untuk aktiviti atau ruang pameran bersebelahan diurus secara berasingan.', 'Use the public approaches. Adjacent exhibitions or activities handle admission separately.', '户外游览沿公共通道进行，邻近展馆或活动各自办理入场。'],
  worship: ['Lihat bangunan dari laluan awam. Bagi kemasukan ke ruang ibadat, ikut arahan di pintu.', 'View the exterior from the public path. For access to worship areas, follow the instructions at the entrance.', '从公共通道参观建筑外部。进入礼拜空间前，按入口访客指引办理。'],
  museum: ['Tanya kaunter tentang kategori tiket dan perkara yang termasuk apabila masuk.', 'Ask at the ticket desk which category applies and what admission covers.', '到馆后在售票处确认适用票种及包含的展区。'],
  park: ['Pilih tiket mengikut umur dan kategori pelawat melalui saluran tarikan.', 'Select the correct age and visitor category at the attraction’s ticket channel.', '通过景点购票渠道选择适用的年龄及游客类别。'],
};
const visitNotes: Record<string, Localized> = {
  outdoor: ['Kekal di laluan awam dan beri ruang kepada pejalan kaki. Bawa air untuk hentian yang terdedah.', 'Stay on public paths and leave room for others to pass. Bring water for exposed stops.', '沿公共通道走，给其他行人留出空间。无遮阴的路段记得带水。'],
  worship: ['Hormati waktu ibadat, pakaian sopan dan arahan fotografi di pintu masuk.', 'Respect worship times, dress modestly and follow the photography rules at the entrance.', '穿着得体，避开正在进行的仪式，并遵守入口处的拍照规定。'],
  museum: ['Ikut tanda fotografi di setiap galeri. Simpan tiket hingga lawatan selesai.', 'Follow photography signs in each gallery and keep your ticket until the visit is over.', '按展厅标识拍照，参观结束前保留门票。'],
  park: ['Bawa air dan berehat di tempat teduh. Gunakan laluan dan kawasan pemerhatian yang ditetapkan.', 'Bring water and take breaks in the shade. Use designated paths and viewing areas.', '带饮水并在阴凉处休息，使用指定步道与观察区。'],
};
const ratingSources: Record<string, [number, number, string, string?]> = {
  'upside-down-house-melaka': [3.6, 2401, 'https://www.google.com/maps/search/?api=1&query=Upside%20Down%20House%20Melaka%2C%20G12%2C%20G14%2C%20G16%2C%20Jalan%20PM%207%2C%20Plaza%20Mahkota%2C%20Bandar%20Hilir%2C%2075000%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
  'the-shore-oceanarium': [4.2, 3945, 'https://www.google.com/maps/search/?api=1&query=The%20Shore%20Oceanarium%2C%202F-01%2C%20The%20Shore%20Shopping%20Gallery%2C%20193%20Jalan%20Persisiran%20Bunga%20Raya%2C%2075100%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
  'ghost-museum-melaka': [4.9, 2179, 'https://www.google.com/maps/search/?api=1&query=Ghost%20Museum%20Melaka%2C%2043%20Jalan%20Kampung%20Hulu%2C%20Kampung%20Dua%2C%2075200%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
  'cheng-ho-cultural-museum': [4.3, 543, 'https://www.google.com/maps/search/?api=1&query=Cheng%20Ho%20Cultural%20Museum%2C%2051%20Jalan%20Hang%20Jebat%2C%2075200%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
  'cheng-hoon-teng': [4.5, 2871, 'https://www.google.com/travel/hotels/entity/CgoI_-3H7JKKgaUsEAE?gsas=1'],
  'dutch-square': [4.5, 4463, 'https://www.google.com/travel/hotels/entity/CgoI_-3H7JKKgaUsEAE?gsas=1'],
  'melaka-straits-mosque': [4.6, 11737, 'https://www.google.com/travel/hotels/entity/ChgIh9yLse3btuwSGgwvZy8xcTJ3N2dubHQQAQ'],
  'melaka-zoo': [4, 12221, 'https://www.google.com/travel/hotels/entity/CgsI6uymiYH2iejbARAB?ap=ugEGcHJpY2Vz&ts=CAEaBAoCGgAqBAoAGgA'],
  'malaysia-heritage-studios': [4.2, 2815, 'https://www.google.com/travel/hotels/entity/CgsIhqCrkLX755KjARAB?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QCRgcEgcI6g8QCRgdGAEyAhAAKgkKBToDVVNEGgA'],
  'butterfly-reptile-sanctuary': [4.6, 1229, 'https://www.google.com/travel/hotels/entity/ChoI9tatuob4ksXqARoNL2cvMTFnX3ZwOTFzNRAB?ts=CAESABogCgIaABIaEhQKBwjlDxAEGBISBwjlDxAEGBMYATICEAAqCQoFOgNVU0QaAA'],
  'istana-kesultanan-melaka': [4.4, 2331, 'https://www.google.com/travel/hotels/entity/ChkIsMLeiIeFvrcYGg0vZy8xMXN3bDN3MWJkEAE'],
};

export function visitorGuide(slug: string, locale: Locale, content: TopicContent, visit?: TopicContent['visit']) {
  const detail = guideDetails[slug];
  if (!detail || !visit) return;
  const i = localeIndex[locale];
  const admission = visitorAdmission[slug];
  const experience = detail.experience[i];
  const hours = admission?.hours?.[i] ?? visit.hours ?? typicalAccess[detail.kind][i];
  const fees = admission?.fees?.[i] ?? visit.admission ?? ticketAdvice[detail.kind][i];
  const address = admission?.address ?? visit.address;
  const duration = [`${detail.minutes} minit`, `${detail.minutes} minutes`, `${detail.minutes} 分钟`][i];
  const timeAnswer = [
    `Peruntukkan ${duration} di lokasi. Asingkan masa untuk perjalanan dari hentian sebelumnya.`,
    `Allow ${duration} at the site itself. Budget separately for the trip from your previous stop.`,
    `现场建议留出 ${duration}，另计上一站到这里的交通时间。`,
  ][i];
  const extraFaq = [
    { q: ['Berapa lama saya patut berada di sini?', 'How much time should I allow here?', '现场建议留多久？'][i], a: timeAnswer },
    { q: ['Apakah pilihan jika masa singkat?', 'What should I do on a short visit?', '时间有限，优先看什么？'][i], a: detail.shortVisit[i] },
    { q: ['Bagaimana urusan kemasukan?', 'How does admission work?', '怎样办理入场？'][i], a: fees },
  ];
  const snapshot = ratingSources[slug];
  const rating = snapshot ? { score: snapshot[0], count: snapshot[1], source: snapshot[2], checked: snapshot[3] ?? '2026-12-08' } : undefined;
  const oldRoute = [
    [`Mulakan di ${address}.`, experience, 'Kembali ke jalan utama melalui pintu yang sama untuk menyambung ke hentian seterusnya.'],
    [`Start at ${address}.`, experience, 'Return to the main street through the same entrance for your next stop.'],
    [`从 ${address} 一侧开始。`, experience, '参观结束后沿入口方向返回主路，再接下一站。'],
  ][i];
  return {
    name: content.h1,
    tagline: detail.tagline[i],
    experience,
    shortVisit: detail.shortVisit[i],
    kind: kinds[detail.kind][i],
    area: areas[detail.area][i],
    lodging: accommodation[detail.area][i],
    notes: visitNotes[detail.kind][i],
    duration, hours, fees, address, rating,
    phone: admission?.phone,
    transport: visit.transport,
    source: admission?.url ?? visit.source,
    route: content.attraction ? [content.attraction.route[0], detail.shortVisit[i], content.attraction.route[2]] : oldRoute,
    faq: [...content.faq, ...extraFaq],
  };
}

export type VisitorGuide = NonNullable<ReturnType<typeof visitorGuide>>;
