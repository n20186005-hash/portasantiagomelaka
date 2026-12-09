import { visitorAdmission } from './visitor-admission';
import { attractionDetails } from './attraction-details';
import { attractionManagement } from './attraction-management';
import { places } from './attraction-places';
import { attractionPhotos } from './attraction-photos';
import { LOCALES, type Locale, type TopicContent, type TopicDef } from './types';

type Translation = [ms: string, en: string, zh: string];
const travel = {
  chetti: ['Dari Jonker Walk, teruskan ke Jalan Gajah Berang. Jika menggunakan e-hailing, pilih tarikan yang tepat atau turun di gerbang bergajah.', 'From Jonker Walk, continue towards Jalan Gajah Berang. If taking a ride, select the exact attraction or get out at the elephant gateway.', '从鸡场街往 Jalan Gajah Berang 走。搭乘网约车时可选择具体景点，或在象雕村门下车。'],
  river: ['Dari Dataran Belanda, ikut laluan awam di tepi Sungai Melaka ke arah Kampung Hulu. Gunakan peta untuk memilih pangkal jambatan yang betul.', 'From Dutch Square, take the public walkway along the Melaka River towards Kampung Hulu. Use the map to find the correct bridge approach.', '从荷兰红场沿马六甲河的公共步道往甘榜乌鲁方向走，按地图辨认对应的桥头。'],
  kota: ['Dari Porta de Santiago, berjalan melalui Jalan Kota ke pusat warisan. Gunakan lintasan jalan di sekitar Dataran Belanda.', 'From Porta de Santiago, follow Jalan Kota into the heritage quarter. Use marked crossings around Dutch Square.', '从圣地亚哥城门沿 Jalan Kota 走入历史街区，在荷兰红场周围使用有标线的过街处。'],
  harmoni: ['Dari Dataran Belanda, seberangi Sungai Melaka ke sebelah Jonker dan ikut peta ke pintu masuk tempat ibadat. Di Tengkera, teruskan dengan e-hailing jika tidak mahu berjalan jauh.', 'Cross the Melaka River from Dutch Square to the Jonker side and follow the map to the place of worship. Take a ride to Tengkera if you prefer a shorter walk.', '从荷兰红场过河到鸡场街一侧，按地图找到宗教场所入口。前往丁格拉时，如想少走路，可搭乘网约车。'],
  morten: ['Dari pusat warisan, ikut laluan sungai ke arah hulu dan gunakan peta untuk memilih jambatan atau jalan masuk yang terdekat.', 'From the heritage quarter, follow the river upstream and use the map to choose the nearest bridge or access street.', '从历史街区沿河往上游走，再用地图选择离目的地最近的桥或入口道路。'],
  bukit: ['Dari Banda Hilir, halakan navigasi ke Jalan Puteri Hang Li Poh. Mulakan di kaki bukit sebelum memutuskan sama ada mahu mendaki.', 'From Banda Hilir, navigate to Jalan Puteri Hang Li Poh. Begin at the foot of the hill before deciding whether to climb.', '从怡力区出发，先导航至 Jalan Puteri Hang Li Poh，到山脚后再决定是否上坡。'],
  ujong: ['Dari Banda Hilir, gunakan e-hailing ke Ujong Pasir. Tempah perjalanan balik dari pintu masuk atau jalan utama.', 'Take a ride from Banda Hilir toward Ujong Pasir. Arrange pickup from the entrance or main road for the return.', '从怡力区搭车前往乌绒巴西，回程可在入口或主路叫车。'],
  pantai: ['Gunakan e-hailing atau kereta dari Banda Hilir dan pilih pin khusus tempat ini. Rancang lokasi jemput balik sebelum berjalan ke pesisir.', 'Take a ride or drive from Banda Hilir using this attraction’s map pin. Choose a pickup point before heading to the waterfront.', '从怡力区搭车或自驾，使用本站点的专属地图定位。走到海边前可先选好回程上车点。'],
  jmm: ['Mulakan di Porta de Santiago dan berjalan ke muzium melalui Jalan Kota atau Jalan Parameswara mengikut pin pintu masuk.', 'Start at Porta de Santiago and walk to the museum via Jalan Kota or Jalan Parameswara, following the entrance pin.', '以圣地亚哥城门为起点，按地图入口走 Jalan Kota 或 Jalan Parameswara 到馆。'],
  perzim: ['Dari Porta de Santiago, ikut laluan pejalan kaki di sekitar Bukit St. Paul dan gunakan pin muzium untuk mencari pintu yang betul.', 'From Porta de Santiago, follow pedestrian routes around St Paul’s Hill and use the museum pin to locate the entrance.', '从圣地亚哥城门沿圣保罗山周边步行，按博物馆专属定位找入口。'],
  ayer: ['Aturkan perjalanan berkereta atau e-hailing dari Banda Hilir ke Ayer Keroh. Gunakan pintu masuk tarikan ini sebagai destinasi.', 'Arrange a ride or drive from Banda Hilir to Ayer Keroh. Set this attraction’s entrance as the destination.', '从怡力区搭车或自驾前往爱极乐，并将这个景点的入口设为下车点。'],
} satisfies Record<string, Translation>;

const guide = 'https://ebrochures.malaysia.travel/en/malaysia-travel-guide/melaka/';
const mapGuide = 'https://storage.ebrochures.malaysia.travel/storage/IDB_PDF_MTG_EN.pdf#page=53';
const perzim = 'https://perzim.gov.my/muzium-galeri/';
const jmm = 'https://www.jmm.gov.my/files/brosur/MSBM.pdf';
const sources: Record<string, string> = {
  harmoni: 'https://www.malaysia.travel/explore/tracing-history-within-memories-in-melaka',
  morten: 'https://storage.ebrochures.malaysia.travel/storage/MELAKAMAPGUIDEENGLISH_1214.pdf',
  bukit: 'https://storage.ebrochures.malaysia.travel/storage/MELAKAMAPGUIDEENGLISH_1214.pdf#page=2',
  ujong: 'https://storage.ebrochures.malaysia.travel/storage/MELAKAMAPGUIDEENGLISH_1214.pdf#page=2',
  jmm, perzim, ayer: mapGuide, pantai: mapGuide, kota: jmm,
};
const placeSources: Record<string, string> = {
  "naning-heritage-museum": "https://www.mpag.gov.my/the-naning-heritage-and-history-museum/",
  "pantai-pengkalan-balak": "https://www.mpag.gov.my/pengkalan-balak-beach/",
  "jasin-agriculture-museum": "https://www.melakahariini.my/perzim-buka-peluang-rakyat-masuk-muzium-luar-bandar-percuma-31-ogos-ini/",
  "kota-bukit-supai": "https://www.mpag.gov.my/kota-bukit-supai-fort-supai-kuala-linggi/",
  "padang-kemunting-turtle-centre": "https://www.visitmelaka.com.my/index.php/nature-adventure/eco/80-turtle-management-centre",
  "al-khawarizmi-astronomy-complex": "https://visitmelaka.com.my/index.php/lifestyles/education/101-al-khawarizmi-astronomy-complex",
  "mahkota-parade": "https://www.mbmb.gov.my/en/tourism/shopping",
  "pantai-tanjung-bidara": "https://www.mpag.gov.my/tanjung-bidara-beach/",
  "hang-tuah-well": "https://heritage.gov.my/en/tapak-warisan/list/3.html?clearfilters=0&clearordering=0&limitstart3=0&resetfilters=0",
  "sim-mow-yu-calligraphy-museum": "https://smymuseum.org.my/history/",
  "demang-abdul-ghani-gallery": "https://www.heritage.gov.my/en/rumah-penghulu-abdul-ghani-merlimau-melaka.html",
  "melaka-wonderland": "https://www.melakawonderland.com.my/contact-us/",
  "freeport-afamosa-outlet": "https://www.mpag.gov.my/freeport-afamosa-outlet-fao/",
  "the-shore-sky-tower": "https://skytower.theshoremelaka.com/index.php/about-us",
  "melaka-river-cruise": "https://melakarivercruise.my/melaka-river-cruise-main-page/our-service-river-cruise/",
  "malaysia-prison-museum": "https://www.visitmelaka.com.my/index.php/culture-heritagemenu/history",
  "cheng-ho-cultural-museum": "https://www.chengho.my/",
  "ghost-museum-melaka": "https://visitmelaka.com.my/index.php/nature-adventure/recreation/56-ghost-museum-melaka",
  "upside-down-house-melaka": "https://www.upsidedownhousemelaka.com.my/index.php?ws=contactus",
  "the-shore-oceanarium": "https://www.oceanariummelaka.com/index.php/contact",
  "hang-tuah-mausoleum": "https://www.visitmelaka.com.my/index.php/culture-heritagemenu/history",
  "melaka-duck-tour": "https://www.mbmb.gov.my/ms/pelancongan/bandaraya-melaka/melaka-duck-tour",
  'kampung-chetti': 'https://melaka.gov.my/kerajaan/info-negeri/kebudayaan.html',
  'chetti-museum': 'https://visitmelaka.com.my/index.php/culture-heritagemenu/heritage/45-chitty-museum',
  'sri-muthu-mariamman-chetti': 'https://melakachetti.com/our-temples/',
  'sri-kailasanathar-chetti': 'https://melakachetti.com/our-temples/',
  'hang-tuah-bridge': 'https://commons.wikimedia.org/wiki/File:Hang_Tuah_Bridge.JPG',
  'pasar-bridge': 'https://www.muo.gov.my/data/dokumen/permohonan/pelan_tindakan_dokumen/34/Pelan_Tindakan_Smart_City_MBMB_2020.pdf#page=28',
  'kampung-hulu': 'https://www.mbmb.gov.my/index.php/ms/pelancongan/tempat-ibadat/masjid',
  'tengkera-mosque': 'https://www.mbmb.gov.my/index.php/ms/pelancongan/tempat-ibadat/masjid',
  'villa-sentosa': 'https://www.mbmb.gov.my/ms/pelancongan/tempat-bersejarah/kampung-morten',
  'submarine-museum': guide,
  'st-peters-church': 'https://mjdiocese.my/parishes',
  'st-francis-xavier': 'https://mjdiocese.my/parishes',
  'cheng-hoon-teng': 'https://www.malaysia.travel/explore/diverse-religious-heritages-in-melaka-that-are-a-must-see',
  'poh-san-teng': 'https://www.chenghoonteng.org.my/burial.html',
  'bukit-cina': 'https://www.chenghoonteng.org.my/burial.html',
  'butterfly-reptile-sanctuary': 'https://www.butterflyreptile.com/',
  'malaysia-heritage-studios': 'https://mail.visitmelaka.com.my/index.php/nature-adventure/recreation/125-malaysia-heritage-studios',
  'pantai-klebang': 'https://www.malaysia.travel/explore/pantai-klebang',
  'architecture-museum': 'https://www.jmm.gov.my/ms/content/muzium-seni-bina-malaysia',
  'independence-memorial': 'https://www.jmm.gov.my/en/node/5627',
  'kampung-morten': 'https://www.mbmb.gov.my/ms/pelancongan/tempat-bersejarah/kampung-morten',
  'melaka-crocodile-park': 'https://www.visitmelaka.com.my/index.php/nature-adventure/recreation/62-melaka-crocodile-park',
  'hang-jebat-tomb': sources.bukit,
  'hang-kasturi-tomb': sources.bukit,
  'dutch-graveyard': jmm,
};

const etiquette: Record<keyof typeof travel, Translation> = {
  chetti: ['Gunakan lorong awam, minta izin sebelum memotret penghuni dan patuhi arahan di tempat ibadat.', 'Use public lanes, ask before photographing residents and follow instructions at places of worship.', '请走公共村道，拍摄居民前先征得同意，并遵守宗教场所的现场指引。'],
  river: ['Perhatikan perubahan aras antara laluan tebing dan jalan. Gunakan lintasan bertanda apabila perlu menyeberangi jalan raya.', 'Watch for changes in level between the riverside path and the street. Use marked crossings where you need to cross a road.', '留意河岸步道和街面的高差。需要横穿马路时请走标线过街处。'],
  kota: ['Di lorong sempit, berdiri di tepi untuk membaca papan penerangan atau mengambil foto.', 'On narrow streets, step to the side to read signs or take photos.', '在窄街上读说明牌或拍照时，请靠边站。'],
  harmoni: ['Pakai pakaian sopan, ikut arahan tentang kasut dan elakkan mengambil foto semasa ibadat.', 'Dress modestly, follow footwear instructions and avoid photographing worship in progress.', '穿着得体，按现场指引脱鞋，礼拜期间避免拍照。'],
  morten: ['Kekal di lorong awam. Minta izin sebelum mengambil foto penghuni atau memasuki halaman rumah.', 'Stay on public lanes. Ask before photographing residents or entering a yard.', '沿公共村道走。拍摄居民或进入院落前，先征得同意。'],
  bukit: ['Gunakan laluan sedia ada dan elakkan memijak batu nisan atau meninggalkan laluan selepas hujan.', 'Use established paths, keep clear of graves and stay on the trail after rain.', '走现有步道，避开墓碑。雨后不要离开步道。'],
  ujong: ['Bawa air untuk berjalan di luar dan aturkan tempat bertemu semula jika kumpulan berpecah.', 'Carry water for outdoor walking and pick a meeting point if your group splits up.', '户外行走时带水，同伴分开游览前可先约好会合点。'],
  pantai: ['Lindungi kamera daripada percikan air dan kekal dalam kawasan yang dibenarkan di tepi laut.', 'Protect your camera from spray and stay in permitted areas by the sea.', '海边拍摄时注意水花，留在允许进入的区域。'],
  jmm: ['Baca label pameran sebelum mengambil gambar dan ikut arahan fotografi dalam setiap galeri.', 'Read the exhibit labels and follow each gallery’s photography rules.', '阅读展品说明，并按各展厅的规定拍摄。'],
  perzim: ['Mulakan dengan galeri utama dan semak peraturan fotografi sebelum menggunakan kamera.', 'Start with the main gallery and check photography rules before using a camera.', '先看主展厅，拍摄前留意馆内规定。'],
  ayer: ['Bawa air dan pelindung matahari. Untuk lawatan keluarga, tetapkan hentian rehat sebelum memulakan laluan.', 'Bring water and sun protection. On a family visit, decide where to rest before setting off.', '带上饮水和防晒用品。带孩子游览时，出发前先选好休息点。'],
};

const venueEtiquette: Record<string, Translation> = {
  'naning-heritage-museum': [
    "Semasa membaca keterangan di balai bekas penghulu, berdiri di sisi supaya pintu kekal lapang untuk pelawat lain.",
    "When reading the displays in the former chief’s hall, stand to one side so other visitors can pass through the doorway.",
    "在旧官邸的议事厅阅读展览说明时，请靠边站，把门口留给进出的访客。",
  ],
  'kota-bukit-supai': [
    "Berhenti di bahagian laluan yang rata sebelum melihat muara. Jauhi tepi cerun ketika memberi laluan kepada pelawat lain.",
    "Stop on a level part of the path before looking out over the river mouth. Keep away from the slope edge when letting others pass.",
    "看河口时先在平坦的步道上站稳。给其他访客让路时，避开坡边。",
  ],
  'jasin-agriculture-museum': [
    "Baca label pada alat pertanian dan biarkan alat pameran di tempatnya. Tanya petugas jika ingin tahu cara alat itu digunakan.",
    "Read the labels by the farming tools and leave the exhibits in place. Ask staff if you’d like to know how a tool was used.",
    "先看农具旁的展签，不要挪动展品。想了解某件农具怎样操作，可以问馆员。",
  ],
  'padang-kemunting-turtle-centre': [
    "Perhatikan penyu dari kawasan yang dibuka kepada pelawat. Jangan sentuh penyu atau telur, dan biarkan petugas mengendalikan kawasan penetasan.",
    "Watch the turtles from areas open to visitors. Leave the turtles and eggs undisturbed and let staff handle work in the hatchery.",
    "在开放给访客的区域观察海龟。请勿触碰海龟或龟蛋，孵化区的作业交由工作人员处理。",
  ],
  'al-khawarizmi-astronomy-complex': [
    "Semasa tayangan planetarium, senyapkan telefon dan malapkan skrin supaya cahaya tidak mengganggu penonton lain.",
    "During a planetarium show, silence your phone and dim the screen to avoid distracting other visitors.",
    "观看天象演示时，请将手机调为静音并降低屏幕亮度，以免打扰其他观众。",
  ],
  'sim-mow-yu-calligraphy-museum': [
    "Perhatikan sapuan berus dari jarak yang selesa dan elakkan menyentuh karya. Beri ruang kepada pelawat yang mahu membaca keterangan.",
    "Look at the brushstrokes from a comfortable distance and avoid touching the works. Leave space for visitors reading the captions.",
    "欣赏书法笔触时请与作品保持距离，避免触碰，也给阅读展签的访客留出空间。",
  ],
  'demang-abdul-ghani-gallery': [
    "Perlahankan langkah di ambang pintu rumah lama. Jika datang beramai-ramai, masuk bergilir supaya ruang hadapan kekal lapang.",
    "Slow down at the thresholds of the old house. If you come as a group, enter in turns to keep the front area clear.",
    "经过老屋门槛时请放慢脚步。多人同行可轮流进入，让前廊保持畅通。",
  ],
  'mahkota-parade': [
    "Sebelum menempah e-hailing, semak nama pintu keluar Mahkota Parade dan maklumkannya kepada pemandu.",
    "Before booking a ride, check the name of your Mahkota Parade exit and share it with the driver.",
    "离开 Mahkota Parade 叫车前，先确认出口名称，再告诉司机具体的上车位置。",
  ],
  'freeport-afamosa-outlet': [
    "Apabila hujan, berehat di bahagian berbumbung sebelum meneruskan perjalanan melalui laluan terbuka antara deretan kedai.",
    "When it rains, pause under cover before continuing along the open-air paths between the shops.",
    "下雨时可先到有遮挡的位置避雨，再沿露天步道前往下一排商铺。",
  ],
};

const schedules: Record<string, Translation> = {
  'chetti-museum': ['Lawatan melalui janji temu. Hubungi komuniti Chetti sebelum datang.', 'Visits are by appointment. Contact the Chetti community before coming.', '按预约开放。出发前请联系仄迪社群。'],
  'butterfly-reptile-sanctuary': ['Harian 09:00–17:30, kemasukan terakhir 16:30.', 'Daily 09:00–17:30, last entry 16:30.', '每日 09:00–17:30，最晚 16:30 入园。'],
  'architecture-museum': ['Setiap hari 09:00–17:00. Tutup pada dua hari pertama Aidilfitri dan pada Aidiladha.', 'Daily 09:00–17:00. Closed on the first two days of Aidilfitri and on Aidiladha.', '每日 09:00–17:00。开斋节头两天及宰牲节闭馆。'],
};

const labels = {
  visit: ['Cadangan lawatan', 'Visiting tips', '游览建议'],
  where: ['Di manakah pintu masuk?', 'How do I find the entrance?', '怎样找到入口？'],
  highlight: ['Apakah yang patut saya lihat dahulu?', 'What should I look at first?', '到了先看什么？'],
  pair: ['Tarikan mana yang sesuai digabungkan?', 'What can I visit on the same outing?', '可以和哪里一起游览？'],
  time: ['Bila patut saya datang?', 'When should I visit?', '什么时候适合来？'],
  photo: ['Di mana sudut foto yang sesuai?', 'Where is a good photo angle?', '在哪里拍照合适？'],
  etiquette: ['Panduan di lokasi', 'On-site etiquette', '现场游览须知'],
  timeAdvice: ['Mulakan awal untuk mengurangkan berjalan pada waktu tengah hari. Semak jadual premis sebelum memasuki ruang berpagar.', 'Start early to spend less time walking at midday. Check current venue access before entering gated areas.', '可早点出发，少在正午步行。进入设门禁的区域前，先确认当天的参观安排。'],
} satisfies Record<string, Translation>;

const nextStop: Record<string, string> = {
  "naning-heritage-museum": "freeport-afamosa-outlet",
  "pantai-pengkalan-balak": "padang-kemunting-turtle-centre",
  "jasin-agriculture-museum": "demang-abdul-ghani-gallery",
  "kota-bukit-supai": "pantai-tanjung-bidara",
  "padang-kemunting-turtle-centre": "pantai-tanjung-bidara",
  "al-khawarizmi-astronomy-complex": "pantai-tanjung-bidara",
  "mahkota-parade": "menara-taming-sari",
  "pantai-tanjung-bidara": "hang-tuah-mausoleum",
  "hang-tuah-well": "st-johns-fort",
  "sim-mow-yu-calligraphy-museum": "bukit-cina",
  "demang-abdul-ghani-gallery": "portuguese-settlement",
  "melaka-wonderland": "melaka-botanical-garden",
  "freeport-afamosa-outlet": "melaka-botanical-garden",
  "the-shore-sky-tower": "the-shore-oceanarium",
  "melaka-river-cruise": "middleburg-bastion",
  "malaysia-prison-museum": "st-johns-fort",
  "cheng-ho-cultural-museum": "jonker-walk",
  "ghost-museum-melaka": "kampung-hulu",
  "upside-down-house-melaka": "menara-taming-sari",
  "the-shore-oceanarium": "kampung-morten",
  "hang-tuah-mausoleum": "pantai-klebang",
  "melaka-duck-tour": "menara-taming-sari",
  'cheng-hoon-teng': 'kampung-kling',
  'kampung-kling': 'sri-poyyatha',
  'sri-poyyatha': 'cheng-hoon-teng',
  'kampung-hulu': 'pasar-bridge',
  'st-francis-xavier': 'middleburg-bastion',
  'st-peters-church': 'kampung-morten',
  'kampung-morten': 'villa-sentosa',
  'villa-sentosa': 'st-peters-church',
  'bukit-cina': 'poh-san-teng',
  'poh-san-teng': 'hang-li-poh-well',
  'hang-li-poh-well': 'poh-san-teng',
  'st-johns-fort': 'portuguese-settlement',
  'portuguese-settlement': 'st-johns-fort',
  'melaka-straits-mosque': 'porta-de-santiago',
  'middleburg-bastion': 'st-francis-xavier',
  'independence-memorial': 'architecture-museum',
  'islamic-museum': 'architecture-museum',
  'architecture-museum': 'islamic-museum',
  'governors-museum': 'dutch-graveyard',
  'peoples-museum': 'islamic-museum',
  'dutch-graveyard': 'governors-museum',
  'hang-jebat-tomb': 'hang-kasturi-tomb',
  'hang-kasturi-tomb': 'hang-jebat-tomb',
  'tengkera-mosque': 'kampung-chetti',
  'submarine-museum': 'pantai-klebang',
  'pantai-klebang': 'submarine-museum',
  'melaka-zoo': 'melaka-crocodile-park',
  'melaka-botanical-garden': 'melaka-zoo',
  'melaka-crocodile-park': 'melaka-zoo',
  'butterfly-reptile-sanctuary': 'melaka-botanical-garden',
  'malaysia-heritage-studios': 'melaka-botanical-garden',
  'kampung-chetti': 'chetti-museum',
  'chetti-museum': 'sri-muthu-mariamman-chetti',
  'sri-muthu-mariamman-chetti': 'sri-kailasanathar-chetti',
  'sri-kailasanathar-chetti': 'kampung-chetti',
  'hang-tuah-bridge': 'kampung-morten',
  'pasar-bridge': 'hang-tuah-bridge',
};

export const attractionDefs: TopicDef[] = places.map(([slug, , , , , group]) => {
  const related = places.filter((p) => p[0] !== slug && p[5] === group).slice(0, 2).map((p) => p[0]);
  const oldTownWalk = group === 'chetti' || group === 'river' ? 'separuh-hari-banda-hilir' : 'porta-de-santiago';
  return { slug, cluster: 'nearby', image: attractionPhotos[slug]?.image ?? '', related: [...new Set([nextStop[slug], ...related, oldTownWalk])] };
});

export const attractionContent = {} as Record<Locale, Record<string, TopicContent>>;
LOCALES.forEach((locale, i) => {
  attractionContent[locale] = Object.fromEntries(places.map(([slug, en, ms, zh, address, group, msDetail, enDetail, zhDetail, msTip, enTip, zhTip]) => {
    const name = [ms, en, zh][i];
    const detail = [msDetail, enDetail, zhDetail][i];
    const related = places.find((p) => p[0] === nextStop[slug]);
    const legacyStopNames: Record<string, Translation> = {
      'menara-taming-sari': ['Menara Taming Sari', 'Menara Taming Sari', '马六甲旋转塔'],
      'jonker-walk': ['Jonker Walk', 'Jonker Walk', '鸡场街'],
    };
    const next = related
      ? [related[2], related[1], related[3]][i]
      : legacyStopNames[nextStop[slug]]?.[i] ?? 'Porta de Santiago';
    const tip = [msTip, enTip, zhTip][i];
    const title = [`${name}: Panduan lawatan di Melaka`, `${name}: How to Visit in Melaka`, slug === "melaka-duck-tour" ? `${name}指南｜马六甲` : `${name}游览指南｜马六甲`][i];
    const { background, viewpoint } = attractionDetails[slug];
    const responsibility = attractionManagement[slug];
    const upsideDownHouse = slug === 'upside-down-house-melaka';
    const chengHoMuseum = slug === "cheng-ho-cultural-museum";
    const mausoleum = slug === "hang-tuah-mausoleum";
    const duckTour = slug === "melaka-duck-tour";
    const outlet = slug === "freeport-afamosa-outlet";
    const wonderland = slug === "melaka-wonderland";
    const shoreSkyTower = slug === "the-shore-sky-tower";
    const riverCruise = slug === "melaka-river-cruise";
    const prisonMuseum = slug === "malaysia-prison-museum";
    const ghostMuseum = slug === "ghost-museum-melaka";
    const oceanarium = slug === 'the-shore-oceanarium';
    const newAttraction = ["sim-mow-yu-calligraphy-museum", "demang-abdul-ghani-gallery", "hang-tuah-well", "mahkota-parade", "pantai-tanjung-bidara", "padang-kemunting-turtle-centre", "al-khawarizmi-astronomy-complex", "kota-bukit-supai", "jasin-agriculture-museum", "naning-heritage-museum", "pantai-pengkalan-balak"].includes(slug);
    const hours = newAttraction ? visitorAdmission[slug].hours?.[i] : wonderland ? ["Hubungi taman untuk mengesahkan waktu operasi dan tarikan yang dibuka pada hari lawatan.", "Call the park to confirm opening hours and attractions available on your visit date.", "请致电园方确认当天的开放时间与可游玩设施。"][i] : outlet ? ["Laman rasmi menyenaraikan setiap hari 10:00–22:00; semak waktu kedai masing-masing.", "The official site lists daily hours of 10:00–22:00; check individual shop hours.", "官网列出每日 10:00–22:00；各店营业时间请另行查询。"][i] : mausoleum ? ["Rancang lawatan pada waktu siang dan ikut arahan di pintu kawasan.", "Plan a daytime visit and follow instructions at the site entrance.", "建议安排日间游览，并遵守入口处指引。"][i] : duckTour ? ["Hubungi operator atau tanya di kiosk untuk jadual berlepas pada hari lawatan.", "Call the operator or ask at the kiosk for departures on your visit date.", "请致电运营方或向售票处确认当天发车时间。"][i] : shoreSkyTower ? ["Tourism Melaka menyenaraikan Ahad–Khamis 10:30–22:00 dan Jumaat–Sabtu 10:30–23:00.", "Tourism Melaka lists Sunday–Thursday 10:30–22:00 and Friday–Saturday 10:30–23:00.", "马六甲旅游局列出周日至周四 10:30–22:00，周五至周六 10:30–23:00。"][i] : riverCruise ? ["Halaman perkhidmatan menyenaraikan operasi harian 09:00–23:00.", "The service page lists daily operation from 09:00 to 23:00.", "运营方服务页列出每日 09:00–23:00。"][i] : prisonMuseum ? ["Jika merancang lawatan pada hari Isnin, telefon muzium dahulu untuk mengesahkan akses pada hari tersebut.", "If visiting on a Monday, call the museum first to confirm that it is open that day.", "周一前往前，先致电馆方确认当天开馆。"][i] : chengHoMuseum ? ["Isnin–Khamis 09:30–17:15 (kemasukan terakhir 16:30). Jumaat–Ahad dan cuti umum 09:30–18:00 (terakhir 17:15).", "Monday–Thursday 09:30–17:15 (last entry 16:30). Friday–Sunday and public holidays 09:30–18:00 (last entry 17:15).", "周一至周四 09:30–17:15，16:30 停止入场；周五至周日及公共假日 09:30–18:00，17:15 停止入场。"][i] : ghostMuseum ? ["Tourism Melaka menyenaraikan 10:00–19:00 setiap hari. Telefon kaunter jika datang lewat petang.", "Tourism Melaka lists 10:00–19:00 daily. Call the venue if coming late in the afternoon.", "马六甲旅游局列出每日 10:00–19:00。傍晚到访可先致电场馆。"][i] : oceanarium ? ['Setiap hari 10:30–19:00.', 'Daily 10:30–19:00.', '每日 10:30–19:00。'][i] : schedules[slug]?.[i];
    const route = [
      [`Cari pintu masuk di ${address} dengan peta.`, detail, `Sambung ke ${next} jika masih ada masa.`],
      [`Find the entrance or approach on ${address} using the map.`, detail, `Continue to ${next} if time allows.`],
      [`按地图从 ${address} 找到入口或步行接驳点。`, detail, `时间充裕可接着前往${next}。`],
    ][i];
    const mapName = group === 'river' ? ms : en;
    const nextByCar = outlet || slug === "naning-heritage-museum" || slug === "jasin-agriculture-museum" || slug === "kota-bukit-supai" || slug === "pantai-tanjung-bidara" || slug === "hang-tuah-well" || slug === "demang-abdul-ghani-gallery" || slug === 'melaka-straits-mosque' || slug === 'butterfly-reptile-sanctuary';
    if (nextByCar) route[2] = [`Teruskan dengan kereta atau e-hailing ke ${next}.`, `Continue by car or ride-hail to ${next}.`, `如要接着去${next}，建议搭车或自驾。`][i];
    return [slug, {
      h1: name, metaTitle: title, metaDescription: detail, intro: detail, keywords: [],
      sections: [
        { heading: labels.visit[i], body: tip },
        { heading: labels.etiquette[i], body: mausoleum ? ["Gunakan laluan sedia ada, berpakaian sopan dan beri ruang kepada orang yang berziarah.", "Stay on established paths, dress respectfully and leave space for people paying their respects.", "走现有通道，穿着得体，并给凭吊者留出空间。"][i] : duckTour ? ["Ikut arahan petugas ketika menaiki dan semasa kenderaan berada di air. Jika mudah mabuk, pilih tempat duduk dan persediaan yang sesuai.", "Follow the crew’s instructions when boarding and while on the water. If prone to motion sickness, prepare accordingly.", "登车和水上行驶期间听从工作人员指引；容易晕车或晕船的游客请提前做好准备。"][i] : shoreSkyTower ? [
  'Makanan, minuman dan haiwan peliharaan tidak dibenarkan di dek. Ikut arahan petugas ketika menggunakan lantai kaca.',
  'Food, drinks and pets are not allowed on the deck. Follow staff instructions on the glass floor.',
  '观景台内不允许携带食物、饮料和宠物；在玻璃地板上请听从工作人员指引。',
 ][i] : riverCruise ? [
  'Pastikan kanak-kanak ditemani orang dewasa dan ikut arahan petugas ketika naik serta turun dari bot.',
  'Keep children with an adult and follow crew instructions when boarding and leaving the boat.',
  '儿童由成人陪同，上下船时听从工作人员指引。',
 ][i] : prisonMuseum ? [
 'Sesetengah pameran membincangkan hukuman penjara. Pilih ruang yang sesuai jika membawa kanak-kanak dan ikuti arahan petugas.',
 'Some displays concern prison punishment. Choose exhibits appropriate for children and follow staff instructions.',
 '部分展览涉及监禁和刑罚。带孩子时可挑选适合的展区，并遵守工作人员指引。',
 ][i] : chengHoMuseum ? [
          'Baca label sebelum merakam gambar supaya objek pameran dapat dikenal pasti. Semak arahan fotografi sebelum menggunakan denyar.',
          'Read labels before taking photos so you can identify the objects later. Check gallery rules before using a flash.',
          '拍展品前先读标签，便于回看时辨认；使用闪光灯前请看展厅提示。',
        ][i] : ghostMuseum ? [
          'Tanya petugas tentang bilik gelap dan tangga jika ada yang perlukan laluan lebih mudah.',
          'Ask staff about the dim rooms and stairs if someone in your group needs an easier route.',
          '同行者怕黑或上下楼不便时，进馆先向工作人员询问暗室和楼梯分布。',
        ][i] : oceanarium ? [
          'Habiskan makanan dan minuman sebelum masuk. Selesaikan semua pameran yang ingin dilihat sebelum keluar kerana tiket hanya untuk sekali masuk.',
          'Finish food and drinks before entering. See all the exhibits you want before leaving, since admission is for one entry.',
          '入场前先吃完手上的食物和饮料。门票限进场一次，想看的展区都走完再出场。',
        ][i] : upsideDownHouse ? [
          'Ambil giliran apabila set sibuk. Jika memerlukan bantuan untuk bergambar bersama, tanya petugas di ruang pameran.',
          'Take turns when a set is busy. Ask staff to help if everyone in your group wants to be in the picture.',
          '布景有人使用时请轮候。全员都想入镜时，可请场内工作人员协助拍照。',
        ][i] : (venueEtiquette[slug] ?? etiquette[group])[i] },
      ],
      faq: [
        { q: labels.where[i], a: slug === 'cheng-hoon-teng' ? [
          'Gunakan pintu depan tokong di 25 Jalan Tokong, Kampung Dua, 75200 Melaka.',
          'Use the temple’s main gate at 25 Jalan Tokong, Kampung Dua, 75200 Melaka.',
          '从马六甲 Kampung Dua 的 25 Jalan Tokong 进入青云亭正门，邮编 75200。',
        ][i] : tip },
        { q: labels.highlight[i], a: upsideDownHouse ? [
          'Cari perabot yang mudah dikenali, kemudian susun gaya supaya perabot dan badan kelihatan seimbang selepas foto diputar.',
          'Start with a piece of furniture you immediately recognize, then pose so it frames your body when the photo is rotated.',
          '先挑一件一眼能认出来的家具，摆好动作，让照片旋转后家具和人物能构成完整画面。',
        ][i] : background[i] },
        { q: labels.pair[i], a: next },
        { q: labels.time[i], a: upsideDownHouse ? [
          'Rancang untuk tiba sebelum 18:30 pada Isnin–Khamis atau sebelum 20:30 pada Jumaat–Ahad, berdasarkan halaman hubungan. Peruntukkan masa untuk bergambar sebelum tutup.',
          'Plan to arrive well before 18:30 Monday–Thursday or 20:30 Friday–Sunday, using the contact page schedule, to leave time for photos.',
          '按馆方联系页，周一至周四请在 18:30 前、周五至周日请在 20:30 前抵达，并给拍照留足时间。',
        ][i] : hours ?? labels.timeAdvice[i] },
        { q: labels.photo[i], a: viewpoint[i] },
      ],
      updated: '2026-12-08',
      attraction: {
        background: background[i],
        viewpoint: viewpoint[i],
        route,
        responsibility: { ...responsibility, name: responsibility.name[i] },
      },
      visit: {
        address: `${address}, Melaka`,
        query: mapName,
        hours,
        transport: slug === 'upside-down-house-melaka' ? [
          'Dari Porta de Santiago, ikut arah Menara Taming Sari, kemudian terus ke Jalan PM 7 di Plaza Mahkota. Semak nombor unit jika menggunakan e-hailing.',
          'From Porta de Santiago, head towards Menara Taming Sari, then follow the map to Jalan PM 7 in Plaza Mahkota. Check the unit numbers if taking a ride.',
          '从圣地亚哥城门向马六甲旋转塔方向走，再按地图转入 Plaza Mahkota 的 Jalan PM 7。搭车时核对场馆门牌。',
        ][i] : slug === 'tengkera-mosque' ? [
          'Dari Banda Hilir, terus ke Masjid Tengkera melalui Jalan Tengkera. Gunakan e-hailing jika mahu mengurangkan berjalan kaki.',
          'From Banda Hilir, go directly to Tengkera Mosque via Jalan Tengkera. Take a ride if you prefer a shorter walk.',
          '从怡力区走 Jalan Tengkera 直达丁格拉清真寺。想少走路可搭网约车。',
        ][i] : oceanarium || ghostMuseum || chengHoMuseum || prisonMuseum || riverCruise || shoreSkyTower || mausoleum || duckTour || outlet || wonderland || newAttraction ? tip : travel[group][i],
        source: placeSources[slug] ?? sources[group] ?? guide,
      },
    } satisfies TopicContent];
  }));
});
