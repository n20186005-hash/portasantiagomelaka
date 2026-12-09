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
  jasin: ["Jasin", "Jasin", "野新县"],
  alor: ["Alor Gajah, Melaka", "Alor Gajah, Melaka", "马六甲州阿罗牙也"],
  old: ['Kawasan warisan Melaka', 'Melaka heritage quarter', '马六甲历史街区'],
  river: ['Sungai Melaka dan Kampung Morten', 'Melaka River and Kampung Morten', '马六甲河与摩登村一带'],
  coast: ['Pesisir Melaka', 'Melaka waterfront', '马六甲沿海区域'],
  ayer: ['Ayer Keroh', 'Ayer Keroh', '爱极乐'],
};
const accommodation: Record<string, Localized> = {
  jasin: ["Gunakan pekan Jasin sebagai pangkalan untuk muzium. Atur perjalanan berkereta jika menyambung ke Merlimau.", "Use Jasin town as a base for the museum. Arrange a car ride if continuing to Merlimau.", "可住野新镇方便参观博物馆。下一站若是万里茂，建议另安排车程。"],
  alor: ["Pilih penginapan di Alor Gajah untuk menerokai kawasan ini; aturkan perjalanan berasingan ke bandar Melaka.", "Stay in Alor Gajah to explore this district; arrange a separate journey to Melaka city.", "想多游览阿罗牙也，可选择当地住宿；前往马六甲市区需另安排车程。"],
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
  'melaka-wonderland': [3.5, 1872, 'https://www.google.com/maps/search/?api=1&query=Melaka%20Wonderland%20Theme%20Park%20%26%20Resort%2C%20Ayer%20Keroh%2C%20Melaka', '2026-12-09'],
  'freeport-afamosa-outlet': [4.0, 8995, 'https://www.google.com/maps/search/?api=1&query=Freeport%20A%27Famosa%20Outlet%2C%20Jalan%20Kemus%2C%20Alor%20Gajah%2C%20Melaka', '2026-12-09'],
  'hang-tuah-mausoleum': [4.3, 357, 'https://www.google.com/maps/search/?api=1&query=Hang%20Tuah%20Mausoleum%2C%20Jalan%20Tanjung%20Kling%2C%2076400%20Tanjung%20Kling%2C%20Melaka', "2026-12-09"],
  'melaka-duck-tour': [3.1, 176, 'https://www.google.com/maps/search/?api=1&query=Melaka%20Duck%20Tours%2C%20Jalan%20Merdeka%2C%20Banda%20Hilir%2C%2075000%20Melaka', "2026-12-09"],
  "melaka-river-cruise": [4.6, 19, "https://maps.app.goo.gl/qAUppaTfagr48t959", "2026-12-09"],
  'malaysia-prison-museum': [4.6, 1725, 'https://www.google.com/maps/search/?api=1&query=Malaysia%20Prison%20Museum%2C%20Jalan%20Parameswara%2C%20Kampung%20Bandar%20Hilir%2C%2075000%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
  'the-shore-sky-tower': [4.2, 2903, 'https://www.google.com/maps/search/?api=1&query=The%20Shore%20Sky%20Tower%2C%20Tower%201%2C%20The%20Shore%20Shopping%20Gallery%2C%20193%20Jalan%20Persisiran%20Bunga%20Raya%2C%2075100%2C%20Melaka%2C%20Malaysia', "2026-12-09"],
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
  if (slug === 'melaka-wonderland') {
    extraFaq.push({ q: ['Bila perlu beli e-tiket?', 'When should I buy an e-ticket?', '电子票需要提前多久购买？'][i], a: ['Laman taman menyatakan e-tiket perlu dibeli sekurang-kurangnya dua hari sebelum lawatan; untuk lawatan dalam 48 jam, beli di kaunter.', 'The park says to buy e-tickets at least two days before visiting; for visits within 48 hours, purchase at the counter.', '园方说明电子票须至少提前两天购买；48 小时内到访可在柜台购票。'][i] });
    extraFaq.push({ q: ['Apa yang perlu disediakan untuk bermain air?', 'What should I bring for water play?', '玩水需要准备什么？'][i], a: ['Bawa pakaian renang, tuala, pakaian salin dan perlindungan matahari. Ikut peraturan pakaian dan arahan petugas.', 'Bring swimwear, towels, a change of clothes and sun protection. Follow the park’s clothing rules and staff instructions.', '带泳衣、毛巾、替换衣物和防晒用品，并遵守园区着装要求及工作人员指引。'][i] });
    extraFaq.push({ q: ['Adakah aktiviti tasik termasuk dalam tiket?', 'Are lake activities included in admission?', '湖畔活动包含在门票内吗？'][i], a: ['Laman taman menyenaraikan aktiviti tasik secara berasingan. Semak harga serta syarat setiap aktiviti sebelum membeli.', 'The park lists lake activities separately. Check the price and terms of each activity before buying.', '园方将湖畔活动另行列出，购票前请确认各项活动的费用和参加条件。'][i] });
  }
  if (slug === 'freeport-afamosa-outlet') {
    extraFaq.pop();
    extraFaq.push({ q: ['Bagaimana memilih kedai sebelum datang?', 'How can I choose shops before arriving?', '出发前怎样挑选店铺？'][i], a: ['Gunakan direktori pusat beli-belah di laman rasmi untuk memilih kedai, kemudian semak waktu setiap kedai.', 'Use the mall directory on the official website to choose shops, then check each shop’s hours.', '可先查看商场官网的商户目录，挑选想逛的店铺，再分别确认营业时间。'][i] });
    extraFaq.push({ q: ['Adakah tempat ini sama dengan kota A Famosa?', 'Is this the historic A Famosa gateway?', '这里是古城门 A Famosa 吗？'][i], a: ['Tidak. Outlet ini di Alor Gajah; Porta de Santiago terletak di Banda Hilir, bandar Melaka. Rancang perjalanan berasingan.', 'No. The outlet is in Alor Gajah; Porta de Santiago is in Banda Hilir, Melaka city. Plan separate journeys.', '不是。奥特莱斯位于阿罗牙也；圣地亚哥城门位于马六甲市怡力区，请分开安排交通。'][i] });
  }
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
