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
