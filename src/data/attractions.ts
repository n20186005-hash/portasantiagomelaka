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
    const next = related ? [related[2], related[1], related[3]][i] : 'Porta de Santiago';
    const tip = [msTip, enTip, zhTip][i];
    const title = [`${name}: Panduan lawatan di Melaka`, `${name}: How to Visit in Melaka`, `${name}游览指南｜马六甲`][i];
    const { background, viewpoint } = attractionDetails[slug];
    const responsibility = attractionManagement[slug];
    const hours = schedules[slug]?.[i];
    const route = [
      [`Cari pintu masuk di ${address} dengan peta.`, detail, `Sambung ke ${next} jika masih ada masa.`],
      [`Find the entrance or approach on ${address} using the map.`, detail, `Continue to ${next} if time allows.`],
      [`按地图从 ${address} 找到入口或步行接驳点。`, detail, `时间充裕可接着前往${next}。`],
    ][i];
    const mapName = group === 'river' ? ms : en;
    const nextByCar = slug === 'melaka-straits-mosque' || slug === 'butterfly-reptile-sanctuary';
    if (nextByCar) route[2] = [`Teruskan dengan kereta atau e-hailing ke ${next}.`, `Continue by car or ride-hail to ${next}.`, `如要接着去${next}，建议搭车或自驾。`][i];
    return [slug, {
      h1: name, metaTitle: title, metaDescription: detail, intro: detail, keywords: [],
      sections: [
        { heading: labels.visit[i], body: tip },
        { heading: labels.etiquette[i], body: etiquette[group][i] },
      ],
      faq: [
        { q: labels.where[i], a: tip },
        { q: labels.highlight[i], a: background[i] },
        { q: labels.pair[i], a: next },
        { q: labels.time[i], a: hours ?? labels.timeAdvice[i] },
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
        transport: travel[group][i],
        source: placeSources[slug] ?? sources[group] ?? guide,
      },
    } satisfies TopicContent];
  }));
});
