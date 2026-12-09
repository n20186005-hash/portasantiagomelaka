import type { Localized } from './visitor-guide-details';

type Admission = {
  hours?: Localized;
  fees?: Localized;
  url?: string;
  phone?: string;
  address?: string;
};

const perzimUrl = 'https://perzim.gov.my/harga-tiket/';
const perzimHours: Localized = [
  'Selasa–Ahad 09:00–17:30. Kemasukan terakhir 16:30. Tutup Isnin.',
  'Tuesday–Sunday 09:00–17:30. Last entry 16:30. Closed Monday.',
  '周二至周日 09:00–17:30，16:30 停止入场，周一闭馆。',
];

function museumFees(localAdult: number, localChild: number, visitorAdult: number, visitorChild: number): Localized {
  return [
    `Warganegara: dewasa RM${localAdult}, kanak-kanak RM${localChild}. Bukan warganegara: dewasa RM${visitorAdult}, kanak-kanak RM${visitorChild}.`,
    `Malaysian citizens: adults RM${localAdult}, children RM${localChild}. Non-citizens: adults RM${visitorAdult}, children RM${visitorChild}.`,
    `马来西亚公民成人 RM${localAdult}、儿童 RM${localChild}。非公民成人 RM${visitorAdult}、儿童 RM${visitorChild}。`,
  ];
}

const standardMuseum: Admission = { hours: perzimHours, fees: museumFees(10, 5, 20, 10), url: perzimUrl };

export const visitorAdmission: Record<string, Admission> = {
  "naning-heritage-museum": { hours: ["Hubungi PERZIM sebelum bertolak untuk menyemak waktu muzium dan kemasukan terakhir.", "Contact PERZIM before travelling for opening hours and last admission.", "出发前可向 PERZIM 查询开馆时间和最晚入场时间。"], fees: ["Tanya PERZIM tentang harga semasa dan aturan lawatan berkumpulan.", "Ask PERZIM about current admission and group visits.", "可向 PERZIM 查询现行票价及团体参观安排。"], url: "https://www.mpag.gov.my/the-naning-heritage-and-history-museum/", phone: "+60 6-282 6526" },
  "pantai-pengkalan-balak": { hours: ["Datang pada waktu siang atau sebelum matahari terbenam. Ikut notis cuaca dan akses setempat.", "Come in daylight or before sunset. Follow local weather and access notices.", "建议白天或日落前到访，出发前看天气，并遵循现场通行提示。"], fees: ["Gunakan laluan awam. Semak caj parkir, makanan dan penginapan secara berasingan.", "Use public access. Check parking, food and accommodation charges separately.", "从公共通道进入，停车、餐饮和住宿费用各自查询。"], url: "https://www.mpag.gov.my/pengkalan-balak-beach/" },
  "jasin-agriculture-museum": { hours: ["Hubungi PERZIM untuk waktu muzium dan waktu kemasukan terakhir pada tarikh lawatan.", "Contact PERZIM for the museum’s hours and last admission on your visit date.", "到访前可向 PERZIM 查询该馆的开放时间与最晚入场时间。"], fees: ["Tanya kaunter mengenai harga biasa dan kategori tiket sebelum masuk.", "Ask the desk about regular admission and ticket categories before entering.", "入馆前可向柜台查询常规票价及适用票种。"], phone: "+60 6-282 1303", url: "https://perzim.gov.my/" },
  "kota-bukit-supai": { hours: ["Datang pada waktu siang. Ikut papan tanda jika laluan ditutup selepas hujan atau bagi kerja penyelenggaraan.", "Visit in daylight and follow posted signs if the path is closed after rain or for maintenance.", "建议白天前往。若遇雨后或维护封闭，按现场标识通行。"], fees: ["Rujuk papan tanda masuk di kaki bukit atau hubungi majlis perbandaran sebelum datang berkumpulan.", "Check access signs at the foot of the hill or call the council before bringing a group.", "查看山脚入口标牌。团体到访前可先联系市议会。"], phone: "+60 6-556 4909", url: "https://www.mpag.gov.my/kota-bukit-supai-fort-supai-kuala-linggi/" },
  "padang-kemunting-turtle-centre": { hours: ["Tourism Melaka menyenaraikan Selasa–Ahad, 10:00–17:00. Hubungi pusat untuk lawatan berkumpulan atau semasa cuti.", "Tourism Melaka lists Tuesday–Sunday, 10:00–17:00. Call ahead for group visits or holidays.", "马六甲旅游局列出周二至周日 10:00–17:00。团体或节假日到访可先致电中心。"], fees: ["Hubungi pusat untuk bayaran atau tempahan bagi program khas.", "Call the centre for any charges or booking arrangements for special programmes.", "如想参加专题活动，请致电中心了解收费与预约安排。"], phone: "+60 6-384 6754", url: "https://www.visitmelaka.com.my/index.php/nature-adventure/eco/80-turtle-management-centre" },
  "al-khawarizmi-astronomy-complex": { hours: ["Telefon dahulu untuk jadual galeri, tayangan dan cerapan pada tarikh lawatan. Cerapan bergantung pada program serta keadaan langit.", "Call for gallery, show and observing times on your visit date. Observing depends on the programme and sky conditions.", "出发前致电查询当天展厅、演示与观测场次。观测按活动排期及天空状况安排。"], fees: ["Tanya kaunter tentang harga untuk galeri dan tayangan serta tempahan kumpulan.", "Ask the visitor desk about gallery and show prices and group bookings.", "展厅、天象演示的票价以及团体预约，请向游客柜台查询。"], phone: "+60 6-385 2671", url: "https://visitmelaka.com.my/index.php/lifestyles/education/101-al-khawarizmi-astronomy-complex" },
  "mahkota-parade": { hours: ["Direktori bandar menyenaraikan pembukaan pada 10:00. Hubungi pusat beli-belah untuk waktu tutup dan jadual cuti.", "The city directory lists a 10:00 opening. Call the mall for closing times and holiday hours.", "市政名录列出的开门时间为 10:00。关门时间与节假日安排可致电商场查询。"], fees: ["Tiada tiket masuk pusat beli-belah. Parkir dan aktiviti berbayar diurus secara berasingan.", "There is no mall admission ticket. Parking and paid activities are handled separately.", "进入商场无需门票，停车与付费活动另计。"], url: "https://www.mbmb.gov.my/en/tourism/shopping", phone: "+60 6-282 6151" },
  "pantai-tanjung-bidara": { hours: ["Rancang lawatan pada waktu siang dan ikut notis akses serta cuaca setempat.", "Visit in daylight and follow posted access and weather notices.", "建议白天到访，并遵循现场通行和天气提示。"], fees: ["Gunakan laluan pantai awam. Semak papan tanda untuk parkir atau kemudahan berbayar.", "Use the public beach access. Check signs for parking or paid facilities.", "从公共入口进入海滩，停车或设施收费以现场标牌为准。"], url: "https://www.mpag.gov.my/tanjung-bidara-beach/" },
  "hang-tuah-well": { hours: ["Datang pada waktu siang dan ikut notis akses setempat.", "Visit in daylight and follow local access signs.", "建议白天到访，按现场标识通行。"], fees: ["Semak arahan kemasukan di telaga. Tiket pusat pameran berdekatan adalah urusan berasingan.", "Follow admission signs at the well. Tickets for the nearby exhibition centre are handled separately.", "古井参观按现场指示办理，附近展馆的票务另行处理。"], phone: "+60 6-282 7464", url: "https://www.jmm.gov.my/en/perigi-hang-tuah" },
  "sim-mow-yu-calligraphy-museum": { hours: ["Laman muzium menyenaraikan 10:00–13:00 dan 14:00–17:00, tutup pada hari Selasa.", "The museum lists 10:00–13:00 and 14:00–17:00, closed Tuesdays.", "馆方列出开放时间为 10:00–13:00、14:00–17:00，周二休馆。"], fees: ["Sumbangan yang disenaraikan: dewasa RM10, pelajar RM2.", "Listed donations are RM10 for adults and RM2 for students.", "馆方列出的乐捐金额为成人 RM10、学生 RM2。"], phone: "+60 16-700 1762", url: "https://smymuseum.org.my/" },
  "demang-abdul-ghani-gallery": { hours: ["Hubungi PERZIM untuk waktu galeri sebelum bertolak ke Merlimau.", "Call PERZIM to confirm the gallery’s hours before travelling to Merlimau.", "前往万里茂前可致电 PERZIM 确认展馆开放安排。"], fees: ["Tanya PERZIM tentang bayaran masuk dan kategori tiket untuk tarikh lawatan.", "Ask PERZIM about admission and ticket categories for your visit date.", "可向 PERZIM 查询到访当天的门票和适用票种。"], phone: "+60 6-282 6526", url: "https://perzim.gov.my/" },
  "melaka-wonderland": { hours: ["Hubungi taman untuk mengesahkan waktu operasi dan tarikan yang dibuka pada hari lawatan.", "Call the park to confirm opening hours and attractions available on your visit date.", "请致电园方确认当天的开放时间与可游玩设施。"], fees: ["Semak harga dan kategori semasa di laman tiket rasmi. Tiket elektronik perlu dibeli sekurang-kurangnya dua hari lebih awal menurut laman taman.", "Check current prices and categories on the official ticket page. The park says e-tickets must be bought at least two days ahead.", "票价和票种请查看园方售票页。官网说明电子票须至少提前两天购买。"], phone: "+60 6-231 3333", url: "https://www.melakawonderland.com.my/e-tickets/" },
  "freeport-afamosa-outlet": { hours: ["Laman rasmi menyenaraikan setiap hari 10:00–22:00; semak waktu kedai masing-masing.", "The official site lists daily hours of 10:00–22:00; check individual shop hours.", "官网列出每日 10:00–22:00；各店营业时间请另行查询。"], fees: ["Semak harga barangan dan aktiviti dengan kedai atau pengendali masing-masing.", "Check prices for goods and activities with each shop or operator.", "商品与活动价格请向各店或经营方查询。"], phone: "+60 19-600 1355", url: "https://www.freeportafamosa.com/strategic-location" },
  "upside-down-house-melaka": {
    hours: ["Menurut halaman hubungan: Isnin–Khamis 10:00–18:30, Jumaat–Ahad 10:00–20:30. Telefon jika tiba lewat atau pada cuti umum.",
      "Contact page: Monday–Thursday 10:00–18:30, Friday–Sunday 10:00–20:30. Call if arriving late or on a public holiday.",
      "馆方联系页列出周一至周四 10:00–18:30、周五至周日 10:00–20:30。临近关门或公共假日到访，可先致电馆方。"],
    fees: ["Dewasa Malaysia RM18, dewasa bukan Malaysia RM22. Tiket kanak-kanak dan warga emas RM12 untuk rakyat Malaysia atau RM16 untuk pelawat asing. Bawah 90 cm percuma.",
      "Malaysian adults RM18, non-Malaysian adults RM22. Child and senior tickets cost RM12 for Malaysians and RM16 for non-Malaysians. Children under 90 cm enter free.",
      "马来西亚公民成人 RM18、儿童及长者 RM12；非公民成人 RM22、儿童及长者 RM16。身高不足 90 厘米的儿童免费。"],
    phone: "+60 11-1072 2260",
    url: "https://www.upsidedownhousemelaka.com.my/index.php?cat=Upside-Down-House&products_id=2284693&ws=showproducts",
  },
  "the-shore-oceanarium": {
    hours: ["Setiap hari 10:30–19:00.", "Daily 10:30–19:00.", "每日 10:30–19:00。"],
    fees: ["Premium Plus: dewasa RM40, umur 3–12 tahun RM30, warga emas melebihi 60 tahun RM30. Pakej merangkumi satu kemasukan, pakej 3D dan cenderamata.",
      "Premium Plus: RM40 for adults, RM30 for ages 3–12 and RM30 for seniors over 60. The package includes one entry, a 3D package and a souvenir.",
      "Premium Plus 成人 RM40、3 至 12 岁儿童 RM30、60 岁以上长者 RM30。费用包含单次入场、3D 项目和纪念品。"],
    phone: "+60 6-282 9966",
    url: "https://oceanariummelaka.com/index.php/ticket-prices",
  },
  "ghost-museum-melaka": {
    hours: ["Tourism Melaka menyenaraikan 10:00–19:00 setiap hari. Telefon kaunter jika datang lewat petang.", "Tourism Melaka lists 10:00–19:00 daily. Call the venue if coming late in the afternoon.", "马六甲旅游局列出每日 10:00–19:00。傍晚到访可先致电场馆。"],
    fees: ["Tiket berbayar. Pilih tarikh dan kategori pelawat pada halaman tempahan untuk melihat jumlahnya.", "Paid admission. Select your date and visitor category on the booking page to see the total.", "入场需购票。先在购票页选择日期和游客类别，再查看总价。"],
    phone: "+60 6-281 1585",
    url: "https://www.headout.com/melaka-attractions/ghost-museum-melaka-e-18245/",
  },
  "cheng-ho-cultural-museum": {
    hours: ["Isnin–Khamis 09:30–17:15 (kemasukan terakhir 16:30). Jumaat–Ahad dan cuti umum 09:30–18:00 (terakhir 17:15).", "Monday–Thursday 09:30–17:15 (last entry 16:30). Friday–Sunday and public holidays 09:30–18:00 (last entry 17:15).", "周一至周四 09:30–17:15，16:30 停止入场；周五至周日及公共假日 09:30–18:00，17:15 停止入场。"],
    fees: ["Warganegara: dewasa RM10, kanak-kanak RM5. Bukan warganegara: dewasa RM15, kanak-kanak RM8.", "Malaysian citizens: adults RM10, children RM5. Non-citizens: adults RM15, children RM8.", "马来西亚公民成人 RM10、儿童 RM5；非公民成人 RM15、儿童 RM8。"],
    url: "https://www.chengho.my/",
  },
  "malaysia-prison-museum": { hours: ["Jika merancang lawatan pada hari Isnin, telefon muzium dahulu untuk mengesahkan akses pada hari tersebut.", "If visiting on a Monday, call the museum first to confirm that it is open that day.", "周一前往前，先致电馆方确认当天开馆。"], fees: ["Tanya kaunter tentang kategori tiket dan harga semasa.", "Ask the ticket desk for current prices and visitor categories.", "在售票处确认当日票价和适用票种。"], phone: "+60 6-281 3548", url: "https://www.jmm.gov.my/ms/content/muzium-penjara" },
  "melaka-river-cruise": { hours: ["Halaman perkhidmatan menyenaraikan operasi harian 09:00–23:00.", "The service page lists daily operation from 09:00 to 23:00.", "运营方服务页列出每日 09:00–23:00。"], fees: ["Beli tiket di kaunter atau saluran dalam talian rasmi. Kanak-kanak berumur dua tahun dan ke bawah tidak dikenakan bayaran.", "Buy tickets at the counter or through the official online channel. Children aged two and under enter free.", "可在码头柜台或官方渠道购票；两岁及以下儿童免费。"], phone: "+60 6-281 4322", url: "https://melakarivercruise.my/melaka-river-cruise-main-page/our-service-river-cruise/" },
  "the-shore-sky-tower": { hours: ["Tourism Melaka menyenaraikan Ahad–Khamis 10:30–22:00 dan Jumaat–Sabtu 10:30–23:00.", "Tourism Melaka lists Sunday–Thursday 10:30–22:00 and Friday–Saturday 10:30–23:00.", "马六甲旅游局列出周日至周四 10:30–22:00，周五至周六 10:30–23:00。"], fees: ["Harga laman rasmi: dewasa RM25 dan kanak-kanak 3–12 tahun RM18 pada Isnin–Khamis; dewasa RM35 dan kanak-kanak RM25 pada Jumaat–Ahad.", "Official prices: adults RM25 and children aged 3–12 RM18 Monday–Thursday; adults RM35 and children RM25 Friday–Sunday.", "官网票价：周一至周四成人 RM25、3 至 12 岁儿童 RM18；周五至周日成人 RM35、儿童 RM25。"], phone: "+60 6-288 3833", url: "https://skytower.theshoremelaka.com/index.php/tickets" },
  "hang-tuah-mausoleum": { hours: ["Rancang lawatan pada waktu siang dan ikut arahan di pintu kawasan.", "Plan a daytime visit and follow instructions at the site entrance.", "建议安排日间游览，并遵守入口处指引。"], fees: ["Gunakan laluan yang dibuka kepada pelawat dan rujuk papan tanda setempat.", "Use the routes open to visitors and follow signs at the site.", "沿对游客开放的通道参观，并留意现场指示。"], url: "https://www.visitmelaka.com.my/index.php/culture-heritagemenu/history" },
  "melaka-duck-tour": { hours: ["Hubungi operator atau tanya di kiosk untuk jadual berlepas pada hari lawatan.", "Call the operator or ask at the kiosk for departures on your visit date.", "请致电运营方或向售票处确认当天发车时间。"], fees: ["Tanya harga tiket semasa di kiosk atau dengan operator.", "Ask the kiosk or operator for current ticket prices.", "请向售票处或运营方查询当日票价。"], phone: "+60 16-662 7999", url: "https://www.mbmb.gov.my/ms/pelancongan/bandaraya-melaka/melaka-duck-tour" },
  'cheng-hoon-teng': {
    address: '25 Jalan Tokong, Kampung Dua, 75200 Melaka',
    hours: ['Setiap hari 07:00–19:00 mengikut jadual tokong; doa harian bermula 16:00.', 'Daily 07:00–19:00 on the temple’s schedule; daily prayers begin at 16:00.', '庙方公布每日 07:00–19:00 开放，每日祈祷于 16:00 开始。'],
    url: 'https://www.chenghoonteng.org.my/services.html', phone: '+60 6-282 9343',
  },
  'chetti-museum': {
    hours: ['Lawatan melalui janji temu dengan komuniti Chetti.', 'Visits are by appointment with the Chetti community.', '联系仄迪社群预约参观。'],
    fees: ['Tanya tentang caj ketika menetapkan janji temu.', 'Ask about the admission charge when arranging your visit.', '预约时向社区确认参观费用。'],
    url: 'https://melakachetti.com/',
  },
  'architecture-museum': {
    address: '1 Jalan Kota, 75000 Melaka',
    fees: [
      'Warganegara dewasa RM2, warga emas dan OKU RM1, kanak-kanak 12 tahun ke bawah percuma. Bukan warganegara dewasa RM5, umur 6–12 RM2, bawah 6 percuma.',
      'Malaysian adults RM2, seniors and visitors with disabilities RM1, children 12 and under free. Non-Malaysian adults RM5, ages 6–12 RM2, under 6 free.',
      '马来西亚公民成人 RM2，长者及残障游客 RM1，12 岁及以下儿童免费。非公民成人 RM5，6–12 岁儿童 RM2，未满 6 岁免费。',
    ],
    url: 'https://www.jmm.gov.my/ms/content/muzium-seni-bina-malaysia-0', phone: '+60 6-286 4763',
  },
  'submarine-museum': { ...standardMuseum, address: 'Kompleks Muzium Maritim, Pantai Berlian, Klebang, Melaka' },
  'islamic-museum': { ...standardMuseum, fees: museumFees(3, 2, 5, 3) },
  'peoples-museum': { ...standardMuseum, fees: museumFees(5, 3, 10, 5) },
  'governors-museum': standardMuseum,
  'muzium-samudera': standardMuseum,
  'istana-kesultanan-melaka': standardMuseum,
  'stadthuys-christ-church': {
    hours: [
      'Stadthuys: Selasa–Ahad 09:00–17:30, kemasukan terakhir 16:30. Untuk ruang dalam gereja, ikut jadual paroki.',
      'Stadthuys: Tuesday–Sunday 09:00–17:30, last entry 16:30. Church interior access follows the parish schedule.',
      '市政厅博物馆周二至周日 09:00–17:30，16:30 停止入场。基督堂内部按教堂安排参观。',
    ],
    fees: museumFees(10, 5, 20, 10), url: perzimUrl,
  },
  'melaka-zoo': {
    hours: [
      'Isnin–Jumaat 10:00–17:00; Sabtu, Ahad dan cuti umum 09:00–18:00. Kaunter tutup sejam lebih awal.',
      'Monday–Friday 10:00–17:00; Saturday, Sunday and public holidays 09:00–18:00. The counter closes an hour earlier.',
      '周一至周五 10:00–17:00；周六、周日及公假 09:00–18:00。售票处提前一小时关闭。',
    ],
    fees: ['Pilih kategori dan tarikh di laman jualan Zoo Melaka untuk tambang lawatan siang.', 'Select your visitor category and date on the zoo ticket site for daytime admission.', '在动物园购票页选择游客类别和日期，查看日间门票。'],
    url: 'https://www.amazingzoomelaka.com.my/',
  },
  'butterfly-reptile-sanctuary': {
    address: 'Lebuh Ayer Keroh, next to Ayer Keroh Toll Plaza, 75450 Melaka',
    url: 'https://www.butterflyreptile.com/', phone: '+60 6-232 0033',
  },
  'malaysia-heritage-studios': {
    hours: ['Harian 10:00–18:00. Jualan tiket terakhir 17:00.', 'Daily 10:00–18:00. Last ticket sale 17:00.', '每日 10:00–18:00，17:00 停止售票。'],
    fees: ['Pelawat tempatan: dewasa RM45, umur 4–12 RM35; antarabangsa: dewasa RM72, umur 4–12 RM56.', 'Local visitors: adults RM45, ages 4–12 RM35; international visitors: adults RM72, ages 4–12 RM56.', '本地游客成人 RM45、4–12 岁 RM35；国际游客成人 RM72、4–12 岁 RM56。'],
    url: 'https://mail.visitmelaka.com.my/index.php/nature-adventure/recreation/125-malaysia-heritage-studios', phone: '+60 6-253 2288',
  },
  'menara-taming-sari': {
    fees: ['Pas siang dewasa: tempatan RM20, antarabangsa RM26. Pilih sesi pada halaman tiket.', 'Adult day pass: local RM20, international RM26. Select a session on the ticket page.', '成人日场票本地游客 RM20、国际游客 RM26。购票时选择观景时段。'],
    url: 'https://www.menaratamingsari.com/shop/',
  },
  'muzium-baba-nyonya': { address: '48–50 Jalan Tun Tan Cheng Lock, 75200 Melaka', url: 'https://www.babanyonyamuseum.com/ticket/', phone: '+60 12-567 1273' },
  'dutch-square': {
    fees: ['Dataran awam percuma; tiket Stadthuys dibeli berasingan.', 'The public square is free. Stadthuys museum tickets are separate.', '公共广场免费；参观市政厅博物馆另购门票。'],
  },
  'gereja-st-paul': {
    fees: ['Lawatan ke kawasan runtuhan tidak memerlukan tiket.', 'The open ruins do not require a ticket.', '教堂遗址公共区域无需门票。'],
  },
  'jonker-walk': {
    hours: ['Lorong awam boleh dilalui pada siang hari. Rancang lawatan pasar malam pada Jumaat–Ahad.', 'Use the public street by day. Plan a night-market visit for Friday–Sunday.', '白天可沿公共街道游览，夜市行程安排在周五至周日。'],
    fees: ['Berjalan di jalan awam percuma; bayar makanan dan barang di gerai pilihan.', 'The public street is free to walk; pay vendors for food and purchases.', '公共街道免费步行，餐饮和购物按摊位计费。'],
  },
  'melaka-crocodile-park': {
    hours: ['Harian 09:00–18:00.', 'Daily 09:00–18:00.', '每日 09:00–18:00。'],
    url: 'https://www.visitmelaka.com.my/index.php/nature-adventure/recreation/62-melaka-crocodile-park', phone: '+60 6-232 2350',
  },
};
