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
  duyong: ['Kampung Duyong, Melaka', 'Kampung Duyong, Melaka', '马六甲甘榜杜勇'],
  merlimau: ['Merlimau, Jasin', 'Merlimau, Jasin', '野新县万里茂'],
  old: ['Kawasan warisan Melaka', 'Melaka heritage quarter', '马六甲历史街区'],
  river: ['Sungai Melaka dan Kampung Morten', 'Melaka River and Kampung Morten', '马六甲河与摩登村一带'],
  coast: ['Pesisir Melaka', 'Melaka waterfront', '马六甲沿海区域'],
  ayer: ['Ayer Keroh', 'Ayer Keroh', '爱极乐'],
};
const accommodation: Record<string, Localized> = {
  duyong: ['Gunakan bandar Melaka sebagai pangkalan dan atur perjalanan pergi balik ke Kampung Duyong.', 'Use Melaka city as a base and arrange your return ride to Kampung Duyong.', '可住马六甲市区，另安排往返甘榜杜勇的车程。'],
  merlimau: ['Jika turut melawat pekan Jasin, atur kereta untuk menghubungkan kedua-dua hentian. Penginapan di bandar Melaka sesuai jika lawatan juga meliputi Banda Hilir.', 'Arrange a car between Merlimau and Jasin town if visiting both. Stay in Melaka city if your itinerary also includes Banda Hilir.', '还要去野新镇时，可安排两地之间的车程。行程也包含怡力区时，可住马六甲市区。'],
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

const venueDetails: Record<string, { experience: Localized; route: Localized; faq: [Localized, Localized][] }> = {
  'naning-heritage-museum': {
    experience: ["Mulakan dengan balai bekas penghulu. Bangunan ini pernah menjadi kediaman rasmi dan pusat pentadbiran Adat Perpatih. Di ruang pameran, perhatikan bagaimana sejarah Naning diterangkan melalui peranan penghulu dan adat setempat.", "Start with the former chief’s hall. The building served as an official residence and a centre for administering Adat Perpatih. In the exhibition, look for how the chief’s role and local customary practices help explain Naning’s history.", "先看旧官邸的议事厅。这座建筑曾兼作地方首领的官邸与阿达特·柏巴迪习俗的行政中心。进展厅后，沿着地方首领的职责和地方习俗两条线索读南宁的历史。"],
    route: ["Lihat susun atur balai dan kediaman dari luar, kemudian masuk ke ruang pameran untuk menelusuri sejarah penghulu dan Adat Perpatih.", "Read the layout of the hall and residence from outside, then go into the exhibit area to follow the history of the chief and Adat Perpatih.", "先从馆外看议事厅与官邸的布局，再进展区了解地方首领与阿达特·柏巴迪习俗。"],
    faq: [
      [
        ["Apakah beza balai dengan kediaman rasmi?", "How did the hall differ from the official residence?", "议事厅和官邸原来各有什么用途？"],
        ["Balai digunakan untuk urusan penghulu dan pentadbiran adat. Kediaman rasmi ialah tempat tinggalnya. Lihat kedua-dua fungsi ini semasa membaca susun atur bangunan.", "The hall served the chief’s public duties and customary administration. The residence was his official home. Keep both functions in mind when looking at the layout.", "议事厅用于地方首领处理公共事务与习俗行政，官邸是他的正式住所。看建筑布局时，可对照这两种用途。"],
      ],
      [
        ["Apakah tarikh yang membantu saya membaca sejarah bangunan?", "Which dates help make sense of the building’s history?", "看建筑沿革时，可以记住哪三个年份？"],
        ["Bangunan dibina pada 1951 dan mula digunakan pada 1953. Pada 2015, PERZIM menerima bangunan untuk kerja pemuliharaan.", "It was built in 1951 and first used in 1953. PERZIM took it over for conservation in 2015.", "1951 年建成，1953 年开始使用，2015 年由马六甲博物馆机构接收开展修缮。"],
      ],
      [
        ["Apakah nama untuk tempahan perjalanan pulang?", "What name should I give my return driver?", "回程叫车时该填哪个地点？"],
        ["Gunakan nama penuh Muzium Sejarah dan Warisan Naning di Jalan Datuk Naning, Simpang Ampat. Pilih tempat menunggu yang dibenarkan di luar pintu masuk.", "Use the full museum name on Jalan Datuk Naning, Simpang Ampat. Choose a permitted waiting spot outside the entrance.", "选新邦安拔 Jalan Datuk Naning 上的南宁历史与遗产博物馆。到入口外允许停车的位置等车。"],
      ],
    ],
  },
  'demang-abdul-ghani-gallery': {
    experience: ["Dari halaman, lihat jubin berwarna dan tiang berhias nanas di sisi tangga. Anjung berbumbung limas pernah menjadi tempat pertemuan kampung. Bandingkan bentuknya dengan bumbung panjang rumah keluarga di belakang, dan cari ukiran naga pada pintu pemisah verandah dan anjung.", "From the approach, look for the coloured tiles and pineapple ornaments flanking the steps. The hipped-roof veranda was used for village meetings. Compare it with the long-roofed family house behind it, then look for the dragon carvings on the gate between the verandah and front hall.", "从院前先看彩砖台阶和两侧的菠萝形柱饰。四坡屋顶下的前廊曾用于村民议事，后方长屋顶下则是家族居所。再留意门廊与议事前廊之间门扇上的双龙雕饰。"],
    route: ["Berhenti di hadapan tangga untuk melihat jubin, kemudian ikut laluan pelawat ke anjung. Jika ruang keluarga dibuka, perhatikan perubahan daripada anjung pertemuan ke rumah berbumbung panjang.", "Pause in front of the steps to look at the tiles, then follow the visitor route to the front hall. If the family rooms are open, notice how the meeting space gives way to the long-roofed house.", "先在台阶前看彩砖，再沿访客路线前往议事前廊。家族居室开放时，留意从议事空间走入长屋顶居所的过渡。"],
    faq: [
      [
        ["Apakah yang boleh dilihat dari halaman?", "What can I see from the front approach?", "站在院前就能看见哪些细节？"],
        ["Lihat jubin berwarna, kolah air dan tiang berhias nanas di sisi tangga. Berundur sedikit untuk melihat sambungan bumbung anjung dengan rumah belakang.", "Look for the coloured tiles, water basins and pineapple ornaments beside the steps. Take a few steps back to see where the front and rear roofs meet.", "先看彩砖、台阶两侧的水槽和菠萝形柱饰。再往后站几步，看前廊屋顶与后方居所的屋顶如何接合。"],
      ],
      [
        ["Di manakah ukiran naga?", "Where are the dragon carvings?", "双龙雕饰在哪里？"],
        ["Ukiran itu terletak pada pintu pemisah antara verandah dengan anjung. Cari pasangan naga, kemudian bandingkan dengan motif bunga dan burung pada bahagian rumah lain yang terbuka kepada pelawat.", "The pair is on the gate between the verandah and the front hall. Compare it with the floral and bird motifs in other areas open to visitors.", "双龙位于门廊与议事前廊之间的门扇上。看完可在其他开放区域找花鸟纹饰，对照不同部位的雕工。"],
      ],
      [
        ["Adakah anjung sebahagian daripada ruang keluarga?", "Was the front hall part of the family’s private rooms?", "议事前廊原本是家族的居室吗？"],
        ["Anjung ialah tempat penghulu berjumpa penduduk kampung. Kediaman keluarga terletak di belakang, di bawah bumbung panjang. Bezanya lebih mudah dilihat dari sisi bangunan yang boleh dilalui pelawat.", "The headman met villagers in the front hall. The family lived behind it under the long roof. Look from a side of the building open to visitors to see that contrast.", "村长在前廊接待村民、处理村务，家族住在后方的长屋顶建筑。从游客可通行的侧面看，两部分的差异更清楚。"],
      ],
    ],
  },
  'malaysia-prison-museum': {
    experience: ["Mulakan dengan sejarah bangunan H.M. Jail yang dibina pada 1860, kemudian lihat ruang sel. Bandingkan pintu, dinding dan bukaan sel dengan laluan di luarnya. Pameran hukuman menggunakan ruang yang berbeza daripada pameran sejarah bangunan; pilih ruang mengikut minat dan keselesaan rombongan.", "Start with the history of H.M. Jail, built in 1860, then look at a cell. Compare its door, walls and openings with the corridor outside. Punishment displays and building-history exhibits cover different topics, so choose the sections that suit your group.", "先从 1860 年建成的 H.M. Jail 沿革看起，再到牢房。对照牢房门、墙面和开口与外侧走廊的关系。监狱建筑史和刑罚是不同的展览主题，可按同行者的兴趣和接受程度选择。"],
    route: ["Baca sejarah bangunan, kemudian lihat satu sel dan bandingkan pintunya dengan laluan di luar. Pilih pameran seterusnya berdasarkan minat rombongan.", "Read the building history, then look at one cell and compare its door with the passage outside. Choose your next exhibit to suit the group.", "先读建筑沿革，再选一间牢房，对照门的位置与外侧通道。接下来按同行者的兴趣挑选展区。"],
    faq: [
      [
        ["Apakah nama yang betul untuk e-hailing?", "What destination should I select for a ride-hail?", "叫车前往监狱博物馆要选哪个地点？"],
        ["Pilih Muzium Penjara Malaysia, Jalan Parameswara, Banda Hilir. Penjara Sungai Udang ialah institusi berasingan dalam direktori Jabatan Penjara.", "Select Malaysia Prison Museum on Jalan Parameswara, Banda Hilir. Sungai Udang Prison is a separate facility in the Prison Department directory.", "选怡力区 Jalan Parameswara 的 Muzium Penjara Malaysia。双溪乌浪监狱是监狱局名录中的另一处设施。"],
      ],
      [
        ["Apakah yang boleh dilihat bersama kanak-kanak?", "Which exhibits can I choose when visiting with children?", "带孩子可以选择哪些展区？"],
        ["Mulakan dengan sejarah bangunan dan susun atur sel. Tanya petugas tentang laluan yang sesuai jika mahu mengelakkan pameran hukuman.", "Start with the building history and cell layout. Ask staff about the route if your family would prefer to skip the punishment exhibits.", "可先看建筑沿革和牢房格局。若想避开刑罚展区，进馆后可请馆员指引路线。"],
      ],
      [
        ["Nombor manakah untuk bertanya tentang kemasukan berkumpulan?", "Who should I call about a group visit?", "团体参观应打哪个电话？"],
        ["Hubungi muzium di +60 6-281 3548. Nyatakan tarikh dan bilangan pelawat, kemudian tanya tentang kemasukan dan laluan untuk kumpulan.", "Call the museum at +60 6-281 3548. Give your date and group size, then ask about admission and the visitor route.", "致电馆方 +60 6-281 3548。告知日期与人数，再询问团体入场安排和馆内参观路线。"],
      ],
    ],
  },
};

export function visitorGuide(slug: string, locale: Locale, content: TopicContent, visit?: TopicContent['visit']) {
  const detail = guideDetails[slug];
  if (!detail || !visit) return;
  const i = localeIndex[locale];
  const admission = visitorAdmission[slug];
  const venue = venueDetails[slug];
  const experience = venue?.experience[i] ?? detail.experience[i];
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
    route: content.attraction ? [content.attraction.route[0], venue?.route[i] ?? detail.shortVisit[i], content.attraction.route[2]] : oldRoute,
    faq: [...content.faq, ...extraFaq, ...(venue?.faq ?? []).map(([q, a]) => ({ q: q[i], a: a[i] }))],
  };
}

export type VisitorGuide = NonNullable<ReturnType<typeof visitorGuide>>;
