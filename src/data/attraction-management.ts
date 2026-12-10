type Localized = [ms: string, en: string, zh: string];
type Responsibility = { name: Localized; source: string; role?: 'contact' };

const temples = 'https://melakachetti.com/our-temples/';
const perzim = 'https://perzim.gov.my/muzium-galeri/';
const burial = 'https://www.chenghoonteng.org.my/burial.html';
const diocese = 'https://mjdiocese.my/parishes';
const chettiReport = 'https://resources.appgm-sdg.com/wp-content/uploads/2026/10/Selatan-P.138-Kota-Melaka.pdf#page=20';
const city = 'https://www.mbmb.gov.my/ms/pelancongan/destinasi-menarik';
const mosqueDirectory = 'https://www.mbmb.gov.my/index.php/ms/pelancongan/tempat-ibadat/masjid';

const museums: Responsibility = {
  name: ['Perbadanan Muzium Melaka (PERZIM)', 'Melaka Museums Corporation (PERZIM)', '马六甲博物馆机构（PERZIM）'],
  source: perzim,
};
const cathedralParish: Responsibility = {
  name: ['Paroki setempat, Keuskupan Melaka-Johor', 'Local parish, Diocese of Malacca Johore', '马六甲－柔佛教区当地堂区'],
  source: diocese,
};
const mosqueContact: Responsibility = {
  name: ['Pentadbiran masjid setempat', 'Local mosque administration', '清真寺现场管理人员'],
  source: mosqueDirectory, role: 'contact',
};
const cityContact: Responsibility = {
  name: ['Majlis Bandaraya Melaka Bersejarah (MBMB)', 'Historic Melaka City Council (MBMB)', '马六甲历史城市政厅（MBMB）'],
  source: city, role: 'contact',
};
const chettiContact: Responsibility = {
  name: ['Komuniti Chetti Melaka', 'Melaka Chetti community', '马六甲仄迪社群'],
  source: temples, role: 'contact',
};
const burialTrust: Responsibility = {
  name: ['Pemegang amanah Tokong Cheng Hoon Teng', 'Cheng Hoon Teng Temple trustees', '青云亭受托管理机构'],
  source: burial,
};
const hangTuahCouncil: Localized = ['Majlis Perbandaran Hang Tuah Jaya (MPHTJ)', 'Hang Tuah Jaya Municipal Council (MPHTJ)', '汉都亚再也市议会（MPHTJ）'];

export const attractionManagement: Record<string, Responsibility> = {
  "naning-heritage-museum": { name: ["Perbadanan Muzium Melaka (PERZIM)", "Melaka Museums Corporation (PERZIM)", "马六甲博物馆机构（PERZIM）"], source: "https://www.mpag.gov.my/the-naning-heritage-and-history-museum/" },
  "pantai-pengkalan-balak": { name: ["Majlis Perbandaran Alor Gajah", "Alor Gajah Municipal Council", "阿罗牙也市议会"], source: "https://www.mpag.gov.my/pengkalan-balak-beach/", role: "contact" },
  "jasin-agriculture-museum": { name: ["Perbadanan Muzium Melaka (PERZIM)", "Melaka Museums Corporation (PERZIM)", "马六甲博物馆机构（PERZIM）"], source: "https://www.melakahariini.my/perzim-buka-peluang-rakyat-masuk-muzium-luar-bandar-percuma-31-ogos-ini/" },
  "kota-bukit-supai": { name: ["Majlis Perbandaran Alor Gajah", "Alor Gajah Municipal Council", "阿罗牙也市议会"], source: "https://www.mpag.gov.my/kota-bukit-supai-fort-supai-kuala-linggi/", role: "contact" },
  "padang-kemunting-turtle-centre": { name: ["Pejabat Perikanan Negeri Melaka", "Melaka State Fisheries Office", "马六甲州渔业局"], source: "https://www.dof.gov.my/en/services/marine-park-resource-management/marine-park-management/" },
  "al-khawarizmi-astronomy-complex": { name: ["Kompleks Falak Al-Khawarizmi Sdn Bhd (MAIM)", "Kompleks Falak Al-Khawarizmi Sdn Bhd (MAIM)", "Kompleks Falak Al-Khawarizmi Sdn Bhd（马六甲伊斯兰宗教理事会旗下）"], source: "https://www.maim.gov.my/index.php/en/maim-info/subsidiaries-of-maim/kompleks-al-khawarizmi" },
  "mahkota-parade": { name: ["Hektar Property Services", "Hektar Property Services", "Hektar Property Services"], source: "https://www.hektarreit.com/pdf/reports/Hektar-REIT_Annual-Report-2025.pdf#page=30", role: "contact" },
  "pantai-tanjung-bidara": { name: ["Majlis Perbandaran Alor Gajah", "Alor Gajah Municipal Council", "阿罗牙也市议会"], source: "https://www.mpag.gov.my/pantai-tanjung-bidara/", role: "contact" },
  "hang-tuah-well": { name: ["Jabatan Muzium Malaysia", "Department of Museums Malaysia", "马来西亚博物馆局"], source: "https://www.jmm.gov.my/en/perigi-hang-tuah", role: "contact" },
  "sim-mow-yu-calligraphy-museum": { name: ["Persatuan Peminat Lukisan Dan Kaligrafi Sim", "Persatuan Peminat Lukisan Dan Kaligrafi Sim", "Persatuan Peminat Lukisan Dan Kaligrafi Sim"], source: "https://smymuseum.org.my/", role: "contact" },
  "demang-abdul-ghani-gallery": { name: ["Perbadanan Muzium Melaka (PERZIM)", "Melaka Museums Corporation (PERZIM)", "马六甲博物馆机构（PERZIM）"], source: "https://www.melakahariini.my/perzim-buka-peluang-rakyat-masuk-muzium-luar-bandar-percuma-31-ogos-ini/" },
  "melaka-wonderland": { name: ["Melaka Wonderland Sdn Bhd", "Melaka Wonderland Sdn Bhd", "Melaka Wonderland Sdn Bhd"], source: "https://matfa.org.my/members/amusement-theme-parks-water-parks-resorts/", role: "contact" },
  "freeport-afamosa-outlet": { name: ["Langkah Reliti Sdn Bhd", "Langkah Reliti Sdn Bhd", "Langkah Reliti Sdn Bhd"], source: "https://www.freeportafamosa.com/strategic-location", role: "contact" },
  "upside-down-house-melaka": {
    name: ["Upside Down House Melaka", "Upside Down House Melaka", "Upside Down House Melaka（马六甲倒置屋）"],
    source: "https://www.upsidedownhousemelaka.com.my/index.php?ws=contactus",
  },
  "the-shore-oceanarium": { name: ["The Shore Oceanarium Sdn Bhd", "The Shore Oceanarium Sdn Bhd", "The Shore Oceanarium Sdn Bhd"], source: "https://www.oceanariummelaka.com/index.php/contact" },
  "ghost-museum-melaka": { name: ["Theme Master (M) Sdn Bhd", "Theme Master (M) Sdn Bhd", "Theme Master (M) Sdn Bhd"], source: "https://www.findglocal.com/MY/Melaka/108183190551177/Ghost-Museum-Melaka" },
  "cheng-ho-cultural-museum": { name: ["Muzium Budaya Cheng Ho", "Cheng Ho Cultural Museum", "马六甲郑和文化馆"], source: "https://www.chengho.my/" },
  "malaysia-prison-museum": { name: ["Jabatan Penjara Malaysia", "Malaysian Prison Department", "马来西亚监狱局"], source: "https://www.prison.gov.my/ms/ibu-pejabat-penjara/institusi-penjara/melaka", role: "contact" },
  "melaka-river-cruise": { name: ["Perbadanan Sungai dan Pantai Melaka (PPSPM)", "Melaka River and Coastal Development Corporation (PPSPM)", "马六甲河与海岸发展机构（PPSPM）"], source: "https://melakarivercruise.my/melaka-river-cruise-main-page/our-service-river-cruise/" },
  "the-shore-sky-tower": { name: ["The Shore Sky Tower Sdn Bhd", "The Shore Sky Tower Sdn Bhd", "The Shore Sky Tower Sdn Bhd"], source: "https://www.visitmelaka.com.my/index.php/nature-adventure/recreation/138-the-shore-sky-tower" },
  "hang-tuah-mausoleum": { name: ["Perbadanan Muzium Melaka (PERZIM)", "Melaka Museums Corporation (PERZIM)", "马六甲博物馆机构（PERZIM）"], source: "https://www.malaysiakini.com/news/513632", role: "contact" },
  "melaka-duck-tour": { name: ["Melaka Duck Tours", "Melaka Duck Tours", "Melaka Duck Tours"], source: "https://www.visitmelaka.com.my/index.php/nature-adventure/recreation/59-melaka-duck-tours", role: "contact" },
  'cheng-hoon-teng': { ...burialTrust, source: 'https://tcclaw.com.my/wp-content/uploads/2025/07/CHENG-HOON-TENG-TEMPLE-INCORPORATION-ACT-1949.pdf#page=10' },
  'kampung-kling': { ...mosqueContact, source: 'https://masjid.islam.gov.my/maklumatDetailMS/1/0403101' },
  'sri-poyyatha': { name: ['Malacca Nagarathar Nattukkottai Chettiar', 'Malacca Nagarathar Nattukkottai Chettiar', '马六甲纳加拉塔尔纳图科泰切蒂亚尔社群'], source: temples },
  'kampung-hulu': mosqueContact,
  'st-francis-xavier': cathedralParish,
  'st-peters-church': cathedralParish,
  'kampung-morten': { ...cityContact, source: 'https://www.mbmb.gov.my/ms/pelancongan/tempat-bersejarah/kampung-morten' },
  'villa-sentosa': { name: ['Keluarga pemilik Villa Sentosa', 'Villa Sentosa’s owner family', '圣淘沙别墅业主家族'], source: 'https://www.mbmb.gov.my/ms/pelancongan/tempat-bersejarah/kampung-morten' },
  'bukit-cina': burialTrust,
  'poh-san-teng': { ...burialTrust, source: 'https://chenghoonteng.org.my/othertemp.html' },
  'hang-li-poh-well': cityContact,
  'st-johns-fort': cityContact,
  'portuguese-settlement': cityContact,
  'melaka-straits-mosque': mosqueContact,
  'middleburg-bastion': cityContact,
  'independence-memorial': { name: ['Jabatan Muzium Malaysia', 'Department of Museums Malaysia', '马来西亚博物馆局'], source: 'https://www.jmm.gov.my/en/node/5627' },
  'islamic-museum': museums,
  'architecture-museum': { name: ['Jabatan Muzium Malaysia Wilayah Selatan', 'Department of Museums Malaysia, Southern Region', '马来西亚博物馆局南区部门'], source: 'https://www.jmm.gov.my/ms/content/muzium-seni-bina-malaysia-0' },
  'governors-museum': museums,
  'peoples-museum': museums,
  'dutch-graveyard': cityContact,
  'hang-jebat-tomb': cityContact,
  'hang-kasturi-tomb': cityContact,
  'tengkera-mosque': mosqueContact,
  'submarine-museum': museums,
  'pantai-klebang': cityContact,
  'melaka-zoo': { name: hangTuahCouncil, source: 'https://www.parlimen.gov.my/ipms/eps/2023-11-22/CMD.59.2023%20-%20CMD.59.2023.pdf#page=29' },
  'melaka-botanical-garden': { name: hangTuahCouncil, source: 'https://mphtj.gov.my/index.php/ms/hubungi-kami?catid=24%3Aiklan&id=207%3Aiklan-kekosongan-penyewaan-dan-pengurusan&view=article', role: 'contact' },
  'melaka-crocodile-park': { name: ['Kaunter Taman Buaya Melaka', 'Melaka Crocodile Park ticket office', '马六甲鳄鱼公园售票处'], source: 'https://www.visitmelaka.com.my/index.php/nature-adventure/recreation/62-melaka-crocodile-park', role: 'contact' },
  'butterfly-reptile-sanctuary': { name: ['Ayer Keroh Park Sdn Bhd', 'Ayer Keroh Park Sdn Bhd', 'Ayer Keroh Park Sdn Bhd'], source: 'https://matfa.org.my/company/ayer-keroh-park-sdn-bhd/' },
  'malaysia-heritage-studios': { name: ['Kaunter Malaysia Heritage Studios', 'Malaysia Heritage Studios visitor desk', '马来西亚文化遗产园游客服务处'], source: 'https://mail.visitmelaka.com.my/index.php/nature-adventure/recreation/125-malaysia-heritage-studios', role: 'contact' },
  'kampung-chetti': chettiContact,
  'chetti-museum': { name: ['Komuniti Chetti setempat', 'Local Chetti community', '当地仄迪社群'], source: chettiReport },
  'sri-muthu-mariamman-chetti': chettiContact,
  'sri-kailasanathar-chetti': chettiContact,
  'hang-tuah-bridge': cityContact,
  'pasar-bridge': cityContact,
};
