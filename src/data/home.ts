// Kandungan berbahasa untuk laman utama (homepage) A Famosa / Porta de Santiago.
// Tiga bahasa: ms (x-default), en, zh. Struktur dipacu oleh src/components/HomePage.astro.
// Semua teks antaramuka (nav, footer, tajuk seksyen) diletakkan di sini supaya
// tiada lagi kekeliruan bahasa (sebelum ini hardcoded Melayu).

import type { Locale } from './types';

export interface HomeContent {
  title: string;
  description: string;
  touristType: string[];
  // Nav anchor bahagian (id mesti kekal sama merentas bahasa supaya pautan berfungsi).
  nav: { id: string; label: string }[];
  hero: {
    kicker: string;
    h1a: string;
    h1b: string;
    copy: string;
    ratingNote: string;
    cta1: string;
    cta2: string;
    facts: { value: string; label: string }[];
  };
  quick: {
    title: string;
    items: { title: string; body: string; linkText: string; linkHref: string }[];
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    p2: string;
    timeline: { year: string; text: string }[];
    aliasTitle: string;
    aliases: { label: string; note: string }[];
    aliasNote: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    lead: string;
    rows: { label: string; value?: string; isRating?: boolean }[];
    notes: string[];
  };
  transit: {
    eyebrow: string;
    title: string;
    lead: string;
    routes: { num: string; tag: string; title: string; body: string }[];
    mapTitle: string;
  };
  food: {
    eyebrow: string;
    title: string;
    p: string;
    items: { name: string; desc: string }[];
  };
  nearby: {
    eyebrow: string;
    title: string;
    lead: string;
    places: { title: string; desc: string; img?: string }[];
    list: string[];
  };
  practical: {
    eyebrow: string;
    title: string;
    cards: { icon: string; title: string; body: string }[];
  };
  hub: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  faqEyebrow: string;
  faqHeading: string;
  faqIntro: string;
  faq: { q: string; a: string }[];
}

const MAPS_URL = 'https://maps.app.goo.gl/GoR1cJtJjNYFLbq9A';
const TOURISM_MY = 'https://ebrochures.malaysia.travel/en/malaysia-travel-guide/melaka/';

export const HOME: Record<Locale, HomeContent> = {
  ms: {
    title: 'A Famosa Melaka (Porta de Santiago): Sejarah, Waktu & Panduan Lengkap',
    description:
      'Panduan A Famosa / Porta de Santiago Melaka: siapa membina (1511), sejarah kubu Portugis, akses 24 jam percuma di Jln Kota, tiket, parkir, makanan Nyonya berdekatan dan laluan berjalan ke Dataran Belanda.',
    touristType: ['Sejarah', 'Warisan', 'Seni bina'],
    nav: [
      { id: 'kisah', label: 'Kisah' },
      { id: 'lawatan', label: 'Lawatan' },
      { id: 'pengangkutan', label: 'Pengangkutan' },
      { id: 'sekitar', label: 'Sekitar' },
      { id: 'panduan', label: 'Panduan' },
      { id: 'faq', label: 'FAQ' },
    ],
    hero: {
      kicker: 'Porta de Santiago · Gerbang bersejarah Banda Hilir',
      h1a: 'Porta de Santiago',
      h1b: 'A Famosa Melaka',
      copy: 'Sebuah gerbang kecil dengan sejarah yang sangat besar. Porta de Santiago ialah sisa paling dikenali daripada kubu Portugis yang pernah mengawal pesisir Melaka.',
      ratingNote: 'disemak 2026-10-19',
      cta1: 'Cara ke sini',
      cta2: 'Rancang lawatan',
      facts: [
        { value: 'Percuma', label: 'Tiada tiket untuk kawasan gerbang' },
        { value: '24 jam', label: 'Google Maps · disemak 2026-10-19' },
        { value: '30–60 min', label: 'Cadangan untuk gerbang sahaja' },
      ],
    },
    quick: {
      title: 'Gerbang A Famosa: sejarah, waktu dan lokasi',
      items: [
        {
          title: 'Siapa membinanya?',
          body: 'Kubu Portugis dibina pada 1511 di bawah Alfonso de Albuquerque. Porta de Santiago ialah gerbang yang masih berdiri.',
          linkText: 'Rujukan Tourism Malaysia ↗',
          linkHref: TOURISM_MY,
        },
        {
          title: 'Bilakah dibuka?',
          body: 'Google Maps: 24 jam, disemak 19 Oktober 2026. Akses kawasan terbuka tertakluk kepada notis setempat. Waktu muzium dan tarikan berbayar adalah berasingan.',
          linkText: 'Tiket dan cadangan lawatan ↓',
          linkHref: '#lawatan',
        },
        {
          title: 'Di mana gerbang ini?',
          body: 'Jln Kota, Banda Hilir, 75000 Melaka. Ini ialah gerbang sejarah di pusat bandar, berbeza daripada A Famosa Resort.',
          linkText: 'Navigasi ke Porta de Santiago ↗',
          linkHref: MAPS_URL,
        },
      ],
    },
    story: {
      eyebrow: 'Batu yang menyimpan zaman',
      title: 'Satu gerbang, berlapis kuasa.',
      lead: 'A Famosa dibina oleh Portugis selepas penaklukan Melaka pada awal abad ke-16. Kubu ini kemudian melalui zaman Belanda dan British, sebelum sebahagian besarnya dimusnahkan.',
      p2: 'Yang masih berdiri ialah Porta de Santiago — pintu masuk batu yang kini menjadi titik temu mudah untuk memahami sejarah kolonial Melaka sebelum meneruskan pendakian ke Bukit St. Paul.',
      timeline: [
        { year: '1511+', text: 'Portugis membina kubu selepas menawan Melaka.' },
        { year: '1641', text: 'Melaka jatuh kepada Belanda; struktur kubu diubah dan digunakan semula.' },
        { year: '1807', text: 'British memusnahkan sebahagian besar kubu; Porta de Santiago terselamat.' },
        { year: 'Hari ini', text: 'Gerbang menjadi sebahagian daripada landskap warisan pusat bandar Melaka.' },
      ],
      aliasTitle: 'Turut dikenali sebagai',
      aliases: [
        { label: 'A Famosa', note: 'nama yang paling banyak digunakan oleh pelawat' },
        { label: 'Porta de Santiago', note: 'nama gerbang batu yang masih kekal' },
        { label: 'Gerbang A Famosa', note: 'sebutan Melayu untuk pintu kubu ini' },
        { label: 'Kubu Portugis Melaka', note: 'merujuk kubu asal yang dibina selepas 1511' },
      ],
      aliasNote:
        'Satu struktur, beberapa nama: gerbang batu ini muncul sebagai A Famosa, Porta de Santiago dan gerbang kubu Portugis Melaka bergantung pada peta, papan tanda atau bahasa yang digunakan.',
    },
    visit: {
      eyebrow: 'Rancang tanpa tergesa-gesa',
      title: 'Datang ketika cahaya lebih lembut.',
      lead: 'Awal pagi atau lewat petang lebih selesa untuk berjalan di kawasan terbuka dan memberi tekstur yang cantik pada batu laterit.',
      rows: [
        { label: 'Bayaran masuk', value: 'Percuma untuk Porta de Santiago' },
        { label: 'Waktu akses', value: 'Google Maps · 24 jam (2026-10-19)' },
        { label: 'Tempoh dicadang', value: '30–60 minit · 1.5–2 jam dengan Bukit St. Paul' },
        { label: 'Masa terbaik', value: 'Awal pagi atau lewat petang' },
        { label: 'Ulasan pelawat', isRating: true },
      ],
      notes: [
        'Angka ulasan disemak daripada penyenaraian Google Maps pada 2026-10-19 dan boleh berubah. Semak penyenaraian Google Maps untuk nilai semasa serta lokasi tepat gerbang.',
        'Muzium dan bangunan bersejarah berdekatan mempunyai waktu operasi serta bayaran berasingan. Semak notis di lokasi jika anda mahu masuk ke tarikan tersebut.',
      ],
    },
    transit: {
      eyebrow: 'Pengangkutan terperinci',
      title: 'Masuk ke Banda Hilir, kemudian berjalan.',
      lead: 'A Famosa berada di kawasan warisan yang padat dan mesra berjalan kaki. Untuk bahagian terakhir perjalanan, turun di Banda Hilir atau sekitar pusat bandar dan sambung dengan berjalan kaki.',
      routes: [
        {
          num: '01',
          tag: 'Lapangan terbang',
          title: 'KLIA / KLIA2',
          body: 'Pilihan paling praktikal untuk rangkaian penerbangan yang lebih luas. Ambil bas ekspres terus ke Melaka Sentral jika jadual sesuai, atau gunakan pemindahan persendirian. Dari terminal, sambung BAS.MY, teksi atau e-hailing ke Banda Hilir.',
        },
        {
          num: '02',
          tag: 'Lapangan terbang terdekat',
          title: 'Melaka International Airport',
          body: 'Lebih dekat secara geografi tetapi penerbangan berjadual adalah terhad. Jika penerbangan anda tiba di sini, teksi atau e-hailing ialah sambungan paling mudah ke A Famosa; semak pilihan penerbangan semasa sebelum merancang perjalanan.',
        },
        {
          num: '03',
          tag: 'Bas bandar',
          title: 'Dari Melaka Sentral',
          body: 'Melaka Sentral ialah terminal bas utama. Gunakan BAS.MY yang menuju ke pusat bandar/Banda Hilir, kemudian berjalan ke Jln Kota. Laluan dan kekerapan boleh berubah, jadi semak paparan atau aplikasi rasmi semasa perjalanan.',
        },
        {
          num: '04',
          tag: 'Teksi & e-hailing',
          title: 'Turun di tempat yang dibenarkan',
          body: 'Teksi atau e-hailing sesuai jika membawa kanak-kanak, warga emas atau bagasi. Beritahu pemandu anda menuju ke Porta de Santiago. Semak papan tanda sebelum memilih tempat turun dan berjalan kaki dari luar zon jika akses kenderaan dihadkan.',
        },
        {
          num: '05',
          tag: 'Berjalan kaki',
          title: 'Dari Dataran Belanda',
          body: 'Kawasan warisan pusat Melaka boleh diteroka dengan berjalan. Dari Dataran Belanda/Stadthuys, ikut laluan ke arah Bukit St. Paul dan Jln Kota untuk menggabungkan beberapa tarikan dalam satu pusingan.',
        },
        {
          num: '06',
          tag: 'Kereta & parkir',
          title: 'Parkir sebelum zon paling sibuk',
          body: 'Parkir awam dan komersial terdapat di sekitar Banda Hilir dan pusat beli-belah berdekatan. Hujung minggu serta cuti boleh penuh. Apabila akses kenderaan dihadkan, pilih lot di luar zon, ikut papan tanda dan kaedah bayaran setempat, kemudian berjalan ke gerbang.',
        },
      ],
      mapTitle: 'Peta A Famosa, Banda Hilir, Melaka',
    },
    food: {
      eyebrow: 'Makan di sekitar Banda Hilir',
      title: 'Rasa Melaka selepas berjalan.',
      p: 'Daripada gerbang, anda mudah bergerak ke kawasan Banda Hilir, Jonker dan tepi Sungai Melaka untuk mencari hidangan tempatan. Pilih tempat berdasarkan waktu operasi semasa dan tahap kesesakan.',
      items: [
        {
          name: 'Asam pedas',
          desc: 'hidangan berkuah pedas masam yang sangat sinonim dengan Melaka; pilihan seperti Asam Pedas Claypot Lima Beradik berada dalam kawasan Banda Hilir.',
        },
        {
          name: 'Masakan Nyonya / Peranakan',
          desc: 'cari ayam pongteh, pai tee, sambal dan pencuci mulut berasaskan santan di restoran sekitar pusat warisan.',
        },
        {
          name: 'Cendol & kuih',
          desc: 'sesuai untuk berhenti seketika selepas berjalan di bawah cuaca panas; banyak pilihan terdapat menuju Jonker Walk.',
        },
      ],
    },
    nearby: {
      eyebrow: 'Tarikan berdekatan',
      title: 'Sambung kisahnya dengan berjalan kaki.',
      lead: 'A Famosa paling berbaloi apabila dilihat sebagai sebahagian daripada satu laluan warisan, bukan sebagai hentian tunggal.',
      places: [
        {
          title: 'Bukit & Gereja St. Paul',
          desc: 'Naik dari A Famosa untuk melihat runtuhan gereja, batu nisan lama dan pandangan ke bandar.',
          img: '/images/st-paul-church.webp',
        },
        {
          title: 'Dataran Belanda',
          desc: 'Stadthuys, Christ Church dan suasana merah ikonik.',
          img: '/images/dutch-square.webp',
        },
        {
          title: 'Muzium sekitar Jln Kota',
          desc: 'Gabungkan Memorial Pengisytiharan Kemerdekaan dan Muzium Istana Kesultanan Melaka mengikut waktu buka semasa.',
        },
      ],
      list: [
        'Bukit St. Paul (St. Paul’s Hill) — pendakian singkat dari gerbang menuju runtuhan gereja dan pandangan ke Selat Melaka.',
        'Jonker Street / Jonker Walk — lorong warisan untuk kuih, cendol, kedai antik dan pasar malam hujung minggu.',
        'Muzium Istana Kesultanan Melaka (Malacca Sultanate Palace Museum) — replika istana kesultanan di Jln Kota, sesuai digabungkan dalam laluan yang sama.',
        'Memorial Pengisytiharan Kemerdekaan & Dataran Belanda — Stadthuys dan Christ Church dengan bangunan merah ikonik, beberapa minit berjalan kaki.',
      ],
    },
    practical: {
      eyebrow: 'Maklumat praktikal',
      title: 'Tiga perkara sebelum pergi.',
      cards: [
        {
          icon: 'RM',
          title: 'Tiket & kos',
          body: 'Porta de Santiago boleh dikunjungi tanpa tiket. Sediakan bajet berasingan untuk muzium, pengangkutan, parkir dan makanan.',
        },
        {
          icon: 'P',
          title: 'Parkir',
          body: 'Ruang sekitar zon warisan terhad ketika sibuk. Parkir lebih awal di lot awam/komersial Banda Hilir dan teruskan dengan berjalan kaki.',
        },
        {
          icon: '☀',
          title: 'Cuaca & keselesaan',
          body: 'Bawa air, topi atau payung kecil. Kasut yang selesa membantu jika anda mahu mendaki ke Bukit St. Paul dan berjalan ke Dataran Belanda.',
        },
      ],
    },
    hub: {
      eyebrow: 'Panduan & artikel',
      title: 'Terokai A Famosa dengan lebih mendalam.',
      lead: '36 panduan panjang merangkumi sejarah, cara lawatan, makanan berdekatan, tarikan warisan dan rancangan perjalanan — semuanya bermula dari gerbang Porta de Santiago.',
    },
    faqEyebrow: 'FAQ · Jawapan sebelum anda tiba.',
    faqHeading: 'Jawapan sebelum anda tiba.',
    faqIntro: 'Soalan lazim yang pelawat tanya sebelum ke A Famosa — waktu, lokasi dan perkara praktikal.',
    faq: [
      {
        q: 'Siapa yang membina kota A Famosa dan pada tahun bila?',
        a: 'Tourism Malaysia menyatakan kubu A Famosa dibina oleh Portugis di bawah Alfonso de Albuquerque pada 1511. Porta de Santiago ialah salah satu pintu masuk kubu itu yang masih dapat dilihat hari ini.',
      },
      {
        q: 'Adakah gerbang ini sama dengan A Famosa Resort?',
        a: 'Gerbang sejarah Porta de Santiago berada di Jln Kota, Banda Hilir, pusat bandar Melaka. A Famosa Resort ialah destinasi lain; gunakan pautan peta gerbang untuk mengelakkan tersalah tujuan.',
      },
      {
        q: 'Adakah masuk ke A Famosa percuma?',
        a: 'Ya. Kawasan terbuka Porta de Santiago boleh dilawati tanpa tiket masuk. Muzium atau tarikan berbayar di sekitarnya mempunyai caj dan waktu operasi masing-masing.',
      },
      {
        q: 'Berapa lama sesuai berada di A Famosa?',
        a: 'Sekitar 30–60 minit memadai untuk melihat gerbang, merakam foto dan membaca konteks sejarah. Sediakan kira-kira 1.5–2 jam jika anda mahu berjalan sekali ke Bukit St. Paul dan kawasan warisan berdekatan.',
      },
      {
        q: 'Bilakah masa terbaik untuk datang?',
        a: 'Awal pagi atau lewat petang biasanya lebih nyaman untuk berjalan dan mengambil gambar. Tengah hari boleh terasa panas kerana sebahagian kawasan terbuka mempunyai teduhan yang terhad.',
      },
      {
        q: 'Bolehkah datang dengan bas dari Melaka Sentral?',
        a: 'Boleh. Semak peta rangkaian BAS.MY Melaka untuk memilih laluan dan hentian ke pusat bandar, kemudian rancang sambungan ke Jln Kota. Laluan dan kekerapan boleh berubah; tiada waktu berlepas tetap dijanjikan dalam panduan ini.',
      },
      {
        q: 'Ada tempat letak kereta berhampiran A Famosa?',
        a: 'Ada parkir awam dan komersial di sekitar Banda Hilir, termasuk kawasan pusat beli-belah dan lot berhampiran zon warisan. Ruang boleh cepat penuh pada hujung minggu dan cuti; ikut papan tanda serta kaedah bayaran parkir tempatan.',
      },
      {
        q: 'Apakah tarikan yang boleh dikunjungi dengan berjalan kaki?',
        a: 'Bukit dan Gereja St. Paul sangat hampir. Dataran Belanda, Stadthuys, Memorial Pengisytiharan Kemerdekaan dan Muzium Istana Kesultanan Melaka juga berada dalam kawasan warisan yang mudah digabungkan dalam satu laluan berjalan kaki.',
      },
      {
        q: 'Apakah nama lain untuk A Famosa?',
        a: 'Gerbang yang masih berdiri ini dikenali sebagai Porta de Santiago. Ia juga disebut Gerbang A Famosa atau pintu gerbang kubu Portugis Melaka, merujuk kubu asal yang dibina selepas penaklufan 1511.',
      },
      {
        q: 'Bilakah waktu buka Porta de Santiago?',
        a: 'Google Maps menyenaraikan akses 24 jam pada semakan 19 Oktober 2026. Ini merujuk kawasan gerbang terbuka; muzium berdekatan mempunyai waktu sendiri. Lawatan pada waktu siang lebih mudah untuk melihat struktur dan laluan, dan notis penutupan setempat tetap perlu dipatuhi.',
      },
      {
        q: 'Di manakah lokasi tepat Porta de Santiago?',
        a: 'Terletak di Jln Kota, Banda Hilir, 75000 Melaka, Malaysia. Koordinatnya sekitar 2.1916 U, 102.2503 T dan kod plus 57R2+P4 Malacca — berguna jika aplikasi peta anda menyokongnya.',
      },
      {
        q: 'Berapa rating A Famosa di Google?',
        a: 'Setakat 19 Oktober 2026, penyenaraian A Famosa menunjukkan sekitar 4.4 daripada 5 bintang berdasarkan 19,768 ulasan. Angka ini boleh berubah mengikut masa, jadi semak penyenaraian semasa sebelum merancang lawatan.',
      },
    ],
  },

  en: {
    title: 'A Famosa Melaka (Porta de Santiago): History, Hours & Complete Visitor Guide',
    description:
      'Guide to A Famosa / Porta de Santiago Melaka: who built it (1511), the Portuguese fort history, free 24-hour access at Jln Kota, tickets, parking, nearby Nyonya food and the walking route to Dutch Square.',
    touristType: ['History', 'Heritage', 'Architecture'],
    nav: [
      { id: 'kisah', label: 'Story' },
      { id: 'lawatan', label: 'Visit' },
      { id: 'pengangkutan', label: 'Transport' },
      { id: 'sekitar', label: 'Nearby' },
      { id: 'panduan', label: 'Guides' },
      { id: 'faq', label: 'FAQ' },
    ],
    hero: {
      kicker: 'Porta de Santiago · Historic gateway of Banda Hilir',
      h1a: 'Porta de Santiago',
      h1b: 'A Famosa Melaka',
      copy: 'A small gateway with an outsized history. Porta de Santiago is the most recognizable remnant of the Portuguese fort that once guarded Melaka’s coast.',
      ratingNote: 'checked 2026-10-19',
      cta1: 'How to get here',
      cta2: 'Plan your visit',
      facts: [
        { value: 'Free', label: 'No ticket for the gateway area' },
        { value: '24 hours', label: 'Google Maps · checked 2026-10-19' },
        { value: '30–60 min', label: 'Suggested for gateway only' },
      ],
    },
    quick: {
      title: 'A Famosa Gateway: history, hours and location',
      items: [
        {
          title: 'Who built it?',
          body: 'The Portuguese fort was built in 1511 under Afonso de Albuquerque. Porta de Santiago is the gateway that still stands.',
          linkText: 'Tourism Malaysia reference ↗',
          linkHref: TOURISM_MY,
        },
        {
          title: 'When is it open?',
          body: 'Google Maps: open 24 hours, checked 19 October 2026. Access to the open area is subject to local notices. Museums and paid attractions have separate hours.',
          linkText: 'Tickets and visit tips ↓',
          linkHref: '#lawatan',
        },
        {
          title: 'Where is the gateway?',
          body: 'Jln Kota, Banda Hilir, 75000 Melaka. This is the historic gateway in the city centre, distinct from A Famosa Resort.',
          linkText: 'Navigate to Porta de Santiago ↗',
          linkHref: MAPS_URL,
        },
      ],
    },
    story: {
      eyebrow: 'The stone that holds the eras',
      title: 'One gateway, layered with power.',
      lead: 'A Famosa was built by the Portuguese after the conquest of Melaka in the early 16th century. The fort later passed through Dutch and British periods before much of it was destroyed.',
      p2: 'What still stands is Porta de Santiago — the stone entrance that now serves as an easy meeting point for understanding Melaka’s colonial history before continuing the climb to St. Paul’s Hill.',
      timeline: [
        { year: '1511+', text: 'Portuguese build the fort after capturing Melaka.' },
        { year: '1641', text: 'Melaka falls to the Dutch; the fort structure is altered and reused.' },
        { year: '1807', text: 'British destroy much of the fort; Porta de Santiago survives.' },
        { year: 'Today', text: 'The gateway is part of the city-centre heritage landscape of Melaka.' },
      ],
      aliasTitle: 'Also known as',
      aliases: [
        { label: 'A Famosa', note: 'the name most used by visitors' },
        { label: 'Porta de Santiago', note: 'name of the stone gateway that remains' },
        { label: 'Gerbang A Famosa', note: 'Malay term for this fort gateway' },
        { label: 'Portuguese Fort of Melaka', note: 'refers to the original fort built after 1511' },
      ],
      aliasNote:
        'One structure, several names: this stone gateway appears as A Famosa, Porta de Santiago and the Portuguese fort gateway of Melaka depending on the map, signboard or language used.',
    },
    visit: {
      eyebrow: 'Plan without rushing',
      title: 'Come when the light is softer.',
      lead: 'Early morning or late afternoon is more comfortable for walking the open areas and gives the laterite stone a lovely texture.',
      rows: [
        { label: 'Admission', value: 'Free for Porta de Santiago' },
        { label: 'Access hours', value: 'Google Maps · 24 hours (2026-10-19)' },
        { label: 'Suggested duration', value: '30–60 min · 1.5–2 hrs with St. Paul’s Hill' },
        { label: 'Best time', value: 'Early morning or late afternoon' },
        { label: 'Visitor reviews', isRating: true },
      ],
      notes: [
        'Review counts are checked from the Google Maps listing on 2026-10-19 and may change. Check the Google Maps listing for current figures and the exact gateway location.',
        'Nearby museums and historic buildings have separate operating hours and fees. Check on-site notices if you wish to enter those attractions.',
      ],
    },
    transit: {
      eyebrow: 'Detailed transport',
      title: 'Reach Banda Hilir, then walk.',
      lead: 'A Famosa sits in a dense, walkable heritage area. For the final leg, alight at Banda Hilir or around the city centre and continue on foot.',
      routes: [
        {
          num: '01',
          tag: 'Airport',
          title: 'KLIA / KLIA2',
          body: 'The most practical choice for a wider flight network. Take a direct express bus to Melaka Sentral if the schedule suits, or use a private transfer. From the terminal, connect via BAS.MY, taxi or e-hailing to Banda Hilir.',
        },
        {
          num: '02',
          tag: 'Nearest airport',
          title: 'Melaka International Airport',
          body: 'Closer geographically, but scheduled flights are limited. If your flight arrives here, taxi or e-hailing is the easiest connection to A Famosa; check current flight options before planning.',
        },
        {
          num: '03',
          tag: 'City bus',
          title: 'From Melaka Sentral',
          body: 'Melaka Sentral is the main bus terminal. Use BAS.MY heading to the city centre/Banda Hilir, then walk to Jln Kota. Routes and frequency can change, so check the display or official app while travelling.',
        },
        {
          num: '04',
          tag: 'Taxi & e-hailing',
          title: 'Get out at a permitted spot',
          body: 'Taxi or e-hailing suits those with children, elderly companions or luggage. Tell your driver you are heading to Porta de Santiago. Check posted signs before choosing where to get out and walk in from outside the zone when vehicle access is restricted.',
        },
        {
          num: '05',
          tag: 'On foot',
          title: 'From Dutch Square',
          body: 'The central Melaka heritage area is best explored on foot. From Dutch Square/Stadthuys, follow the route toward St. Paul’s Hill and Jln Kota to combine several attractions in one loop.',
        },
        {
          num: '06',
          tag: 'Car & parking',
          title: 'Park before the busiest zone',
          body: 'Public and commercial parking can be found around Banda Hilir and nearby shopping centres. Spaces fill up fast on weekends and holidays. When vehicle access is restricted, choose a car park outside the zone, follow local signs and payment instructions, then walk to the gateway.',
        },
      ],
      mapTitle: 'Map of A Famosa, Banda Hilir, Melaka',
    },
    food: {
      eyebrow: 'Eat around Banda Hilir',
      title: 'Taste Melaka after walking.',
      p: 'From the gateway, it’s easy to move to Banda Hilir, Jonker and the Melaka River side for local dishes. Choose places by current opening hours and crowd levels.',
      items: [
        {
          name: 'Asam pedas',
          desc: 'a spicy-sour soupy dish strongly associated with Melaka; options like Asam Pedas Claypot Lima Beradik are found in the Banda Hilir area.',
        },
        {
          name: 'Nyonya / Peranakan cuisine',
          desc: 'look for ayam pongteh, pai tee, sambal and coconut-based desserts at restaurants around the heritage centre.',
        },
        {
          name: 'Cendol & kuih',
          desc: 'ideal for a pause after walking in the heat; many options lie toward Jonker Walk.',
        },
      ],
    },
    nearby: {
      eyebrow: 'Nearby attractions',
      title: 'Continue the story on foot.',
      lead: 'A Famosa is best appreciated as part of a heritage trail, not a single stop.',
      places: [
        {
          title: 'St. Paul’s Hill & Church',
          desc: 'Climb up from A Famosa to see church ruins, old tombstones and views over the town.',
          img: '/images/st-paul-church.webp',
        },
        {
          title: 'Dutch Square',
          desc: 'Stadthuys, Christ Church and the iconic red atmosphere.',
          img: '/images/dutch-square.webp',
        },
        {
          title: 'Museums around Jln Kota',
          desc: 'Combine the Proclamation of Independence Memorial and the Malacca Sultanate Palace Museum per current opening hours.',
        },
      ],
      list: [
        'St. Paul’s Hill (Bukit St. Paul) — a short climb from the gateway to church ruins and views over the Strait of Melaka.',
        'Jonker Street / Jonker Walk — a heritage lane for kuih, cendol, antique shops and the weekend night market.',
        'Malacca Sultanate Palace Museum — a Sultanate palace replica on Jln Kota, easily combined into the same route.',
        'Proclamation of Independence Memorial & Dutch Square — Stadthuys and Christ Church with iconic red buildings, a few minutes’ walk.',
      ],
    },
    practical: {
      eyebrow: 'Practical information',
      title: 'Three things before you go.',
      cards: [
        {
          icon: 'RM',
          title: 'Tickets & cost',
          body: 'Porta de Santiago can be visited without a ticket. Budget separately for museums, transport, parking and food.',
        },
        {
          icon: 'P',
          title: 'Parking',
          body: 'Space around the heritage zone is limited at busy times. Park earlier at public/commercial lots in Banda Hilir and continue on foot.',
        },
        {
          icon: '☀',
          title: 'Weather & comfort',
          body: 'Bring water, a hat or a small umbrella. Comfortable shoes help if you plan to climb St. Paul’s Hill and walk to Dutch Square.',
        },
      ],
    },
    hub: {
      eyebrow: 'Guides & articles',
      title: 'Explore A Famosa in depth.',
      lead: '36 long-form guides covering history, how to visit, nearby food, heritage attractions and itineraries — all starting from the Porta de Santiago gateway.',
    },
    faqEyebrow: 'FAQ · Answers before you arrive',
    faqHeading: 'Answers before you arrive',
    faqIntro: 'Common questions visitors ask before going to A Famosa — hours, location and practical matters.',
    faq: [
      {
        q: 'Who built the A Famosa fort and in what year?',
        a: 'Tourism Malaysia states the A Famosa fort was built by the Portuguese under Afonso de Albuquerque in 1511. Porta de Santiago is one of the fort’s gateways that can still be seen today.',
      },
      {
        q: 'Is this gateway the same as A Famosa Resort?',
        a: 'The historic Porta de Santiago gateway is on Jln Kota, Banda Hilir, in central Melaka. A Famosa Resort is a different destination; use the gateway map link to avoid going to the wrong place.',
      },
      {
        q: 'Is entry to A Famosa free?',
        a: 'Yes. The open area of Porta de Santiago can be visited without an entry ticket. Nearby museums or paid attractions each have their own charges and operating hours.',
      },
      {
        q: 'How long should I spend at A Famosa?',
        a: 'About 30–60 minutes is enough to see the gateway, take photos and read the historical context. Allow roughly 1.5–2 hours if you also want to walk to St. Paul’s Hill and the nearby heritage area.',
      },
      {
        q: 'When is the best time to come?',
        a: 'Early morning or late afternoon is usually more comfortable for walking and photography. Midday can feel hot because parts of the open area have limited shade.',
      },
      {
        q: 'Can I come by bus from Melaka Sentral?',
        a: 'Yes. Check the BAS.MY Melaka network map to choose a route and stop toward the city centre, then plan the connection to Jln Kota. Routes and frequency can change; no fixed departure times are promised in this guide.',
      },
      {
        q: 'Is there parking near A Famosa?',
        a: 'Public and commercial parking exists around Banda Hilir, including near shopping centres and the heritage zone. Spaces can fill quickly on weekends and holidays; follow signage and local parking payment methods.',
      },
      {
        q: 'What attractions can be visited on foot?',
        a: 'St. Paul’s Hill and Church are very close. Dutch Square, the Stadthuys, the Proclamation of Independence Memorial and the Malacca Sultanate Palace Museum are also within the heritage area and easy to combine into one walking route.',
      },
      {
        q: 'What are other names for A Famosa?',
        a: 'This standing gateway is known as Porta de Santiago. It is also called Gerbang A Famosa or the Portuguese fort gateway of Melaka, referring to the original fort built after the 1511 conquest.',
      },
      {
        q: 'When are the opening hours of Porta de Santiago?',
        a: 'Google Maps lists 24-hour access as checked on 19 October 2026. This refers to the open gateway area; nearby museums keep their own hours. Daytime visits make it easier to see the structure and route, and any local closure notices must be observed.',
      },
      {
        q: 'Where exactly is Porta de Santiago located?',
        a: 'It is on Jln Kota, Banda Hilir, 75000 Melaka, Malaysia. Its coordinates are about 2.1916 N, 102.2503 E and the plus code is 57R2+P4 Malacca — useful if your map app supports it.',
      },
      {
        q: 'What is A Famosa’s Google rating?',
        a: 'As of 19 October 2026, the A Famosa listing shows about 4.4 out of 5 stars based on 19,768 reviews. This figure can change over time, so check the current listing before planning your visit.',
      },
    ],
  },

  zh: {
    title: 'A Famosa 马六甲（Porta de Santiago）：历史、开放时间与完整游客指南',
    description:
      'A Famosa／Porta de Santiago 马六甲导览：由谁建造（1511 年）、葡萄牙堡垒历史、Jln Kota 全天免费开放、门票、停车、周边娘惹美食，以及步行前往荷兰红场的路线。',
    touristType: ['历史', '遗产', '建筑'],
    nav: [
      { id: 'kisah', label: '历史' },
      { id: 'lawatan', label: '游览' },
      { id: 'pengangkutan', label: '交通' },
      { id: 'sekitar', label: '周边' },
      { id: 'panduan', label: '指南' },
      { id: 'faq', label: '常见问题' },
    ],
    hero: {
      kicker: 'Porta de Santiago · 班达希里尔的历史城门',
      h1a: 'Porta de Santiago',
      h1b: 'A Famosa 马六甲',
      copy: '一道小小的城门，却承载着厚重的歷史。Porta de Santiago 是当年守卫马六甲海岸的葡萄牙堡垒中，最被人熟知的一处遗迹。',
      ratingNote: '核对于 2026-10-19',
      cta1: '如何前往',
      cta2: '规划行程',
      facts: [
        { value: '免费', label: '城门区域无需门票' },
        { value: '24 小时', label: 'Google 地图 · 核对于 2026-10-19' },
        { value: '30–60 分钟', label: '仅游览城门的建议时长' },
      ],
    },
    quick: {
      title: 'A Famosa 城门：历史、开放时间与位置',
      items: [
        {
          title: '由谁建造？',
          body: '葡萄牙堡垒于 1511 年在阿方索·德·阿尔布克尔克（Afonso de Albuquerque）麾下建成。Porta de Santiago 是至今仍矗立的城门。',
          linkText: '参考 Tourism Malaysia ↗',
          linkHref: TOURISM_MY,
        },
        {
          title: '何时开放？',
          body: 'Google 地图：24 小时开放，核对于 2026 年 10 月 19 日。开放区域的进入须遵从当地通告。博物馆与收费景点有各自的开放时间。',
          linkText: '门票与游览建议 ↓',
          linkHref: '#lawatan',
        },
        {
          title: '城门在哪里？',
          body: 'Jln Kota，班达希里尔，75000 马六甲。这是位于市中心的歷史城门，与 A Famosa Resort 并非同一处。',
          linkText: '导航至 Porta de Santiago ↗',
          linkHref: MAPS_URL,
        },
      ],
    },
    story: {
      eyebrow: '封存岁月的石块',
      title: '一道城门，层层权力更迭。',
      lead: 'A Famosa 由葡萄牙人于 16 世纪初征服马六甲后建造。这座堡垒后来历经荷兰与英国时期，大部分最终被毁。',
      p2: '至今矗立的便是 Porta de Santiago——这座石质入口如今是了解马六甲殖民历史的便利集合点，之后可继续攀登圣保罗山。',
      timeline: [
        { year: '1511+', text: '葡萄牙人征服马六甲后兴建堡垒。' },
        { year: '1641', text: '马六甲落入荷兰人之手；堡垒结构被改造并重新利用。' },
        { year: '1807', text: '英国人摧毁了堡垒的大部分；Porta de Santiago 得以幸存。' },
        { year: '今天', text: '城门成为马六甲市中心遗产景观的一部分。' },
      ],
      aliasTitle: '亦称为',
      aliases: [
        { label: 'A Famosa', note: '游客最常用名称' },
        { label: 'Porta de Santiago', note: '留存石质城门的名称' },
        { label: 'Gerbang A Famosa', note: '这座堡垒城门的马来语称呼' },
        { label: '马六甲葡萄牙堡垒', note: '指 1511 年后兴建的原始堡垒' },
      ],
      aliasNote:
        '同一座建筑，多个名称：这座石质城门在地图、指示牌或不同语言中，会呈现为 A Famosa、Porta de Santiago 或马六甲葡萄牙堡垒城门。',
    },
    visit: {
      eyebrow: '从容规划',
      title: '趁光线柔和时前来。',
      lead: '清晨或傍晚更适合在开阔区域散步，也为红土石材披上柔和质感。',
      rows: [
        { label: '入场', value: 'Porta de Santiago 免费' },
        { label: '开放时间', value: 'Google 地图 · 24 小时（2026-10-19）' },
        { label: '建议时长', value: '30–60 分钟 · 含圣保罗山约 1.5–2 小时' },
        { label: '最佳时段', value: '清晨或傍晚' },
        { label: '游客评价', isRating: true },
      ],
      notes: [
        '评价数据核对自 Google 地图列表（2026-10-19），可能变动。请查阅 Google 地图列表获取最新数字与城门确切位置。',
        '附近的博物馆与历史建筑有各自的开放时间与收费。若想进入这些景点，请留意现场通告。',
      ],
    },
    transit: {
      eyebrow: '详细交通',
      title: '先到班达希里尔，再步行。',
      lead: 'A Famosa 位于一处紧凑、适合步行的遗产区。最后一程可在班达希里尔或市中心一带下车，再步行前往。',
      routes: [
        {
          num: '01',
          tag: '机场',
          title: 'KLIA / KLIA2',
          body: '若航班网络更广，这是最实用的选择。若时刻表合适，可搭乘直达快巴前往马六甲中央车站，或使用私人接驳。从车站再换乘 BAS.MY 巴士、出租车或网约车前往班达希里尔。',
        },
        {
          num: '02',
          tag: '最近机场',
          title: '马六甲国际机场',
          body: '地理上更近，但定期航班有限。若航班抵达此处，出租车或网约车是前往 A Famosa 最便捷的方式；规划行程前请先查看当前航班选项。',
        },
        {
          num: '03',
          tag: '市内巴士',
          title: '从马六甲中央车站',
          body: '马六甲中央车站是主要巴士总站。搭乘前往市中心／班达希里尔的 BAS.MY 巴士，再步行至 Jln Kota。路线与班次可能变动，行程中请留意站内显示或官方应用。',
        },
        {
          num: '04',
          tag: '出租车与网约车',
          title: '在允許的地點下車',
          body: '帶小孩、長者或行李時，可搭計程車或網約車。告知司機要前往 Porta de Santiago，依現場標誌選擇下車點；遇車輛管制時，在區外下車再步行前往。',
        },
        {
          num: '05',
          tag: '步行',
          title: '从荷兰红场',
          body: '马六甲市中心的遗产区最适合步行游览。从荷兰红场／红屋广场出发，沿路前往圣保罗山与 Jln Kota，可一气串联多处景点。',
        },
        {
          num: '06',
          tag: '自驾与停车',
          title: '在最繁忙区域前停车',
          body: 'Banda Hilir 周邊及附近購物中心有公共與商業停車場，週末與假日車位容易停滿。遇車輛管制時，請依標誌在區外停車並按當地方式繳費，再步行至城門。',
        },
      ],
      mapTitle: 'A Famosa、班达希里尔、马六甲地图',
    },
    food: {
      eyebrow: '班达希里尔周边美食',
      title: '漫步之后，品味马六甲。',
      p: '从城门出发，可轻松前往班达希里尔、鸡场街与马六甲河畔寻觅当地料理。请依据当前营业时间与拥挤程度选择店家。',
      items: [
        {
          name: 'Asam pedas',
          desc: '一道酸辣汤品，与马六甲密不可分；如「Asam Pedas Claypot Lima Beradik」等店家便位于班达希里尔一带。',
        },
        {
          name: '娘惹／峇峇料理',
          desc: '可在遗产中心周边的餐馆找到 ayam pongteh（酱焖鸡）、pai tee（五香盅）、sambal 及椰浆甜点等。',
        },
        {
          name: 'Cendol 与糕饼',
          desc: '在炎热天气步行后小憩片刻再合适不过；沿鸡场街一带选择众多。',
        },
      ],
    },
    nearby: {
      eyebrow: '周边景点',
      title: '步行续写这段故事。',
      lead: '把 A Famosa 视为遗产步道的一环，而非孤立一站，才最值得。',
      places: [
        {
          title: '圣保罗山与教堂',
          desc: '从 A Famosa 拾级而上，可见教堂遗迹、古老墓碑与城镇全景。',
          img: '/images/st-paul-church.webp',
        },
        {
          title: '荷兰红场',
          desc: '红屋（Stadthuys）、基督教堂与标志性的红墙氛围。',
          img: '/images/dutch-square.webp',
        },
        {
          title: 'Jln Kota 周边博物馆',
          desc: '可结合独立宣言纪念馆与马六甲苏丹王朝博物馆，并依各自开放时间前往。',
        },
      ],
      list: [
        '圣保罗山（St. Paul’s Hill）——从城门短途攀登，可达教堂遗迹并俯瞰马六甲海峡。',
        '鸡场街／Jonker Walk——售卖糕点的遗产小巷，有 cendol、古董店与周末夜市。',
        '马六甲苏丹王朝博物馆（Malacca Sultanate Palace Museum）——位于 Jln Kota 的苏丹王宫复制品，可并入同一条路线。',
        '独立宣言纪念馆与荷兰红场——红屋与基督教堂配上标志性的红墙建筑，步行数分钟即可达。',
      ],
    },
    practical: {
      eyebrow: '实用信息',
      title: '出发前三件事。',
      cards: [
        {
          icon: 'RM',
          title: '门票与花费',
          body: 'Porta de Santiago 无需门票即可参观。博物馆、交通、停车与餐饮请另行预算。',
        },
        {
          icon: 'P',
          title: '停车',
          body: '遗产区周边空间在繁忙时段有限。请提早停于班达希里尔的公共／商业停车场，再步行前往。',
        },
        {
          icon: '☀',
          title: '天气与舒适',
          body: '请携带饮用水、帽子或小伞。若打算攀登圣保罗山并步行至荷兰红场，舒适的鞋履会很有帮助。',
        },
      ],
    },
    hub: {
      eyebrow: '指南与文章',
      title: '深入了解 A Famosa。',
      lead: '36 篇长篇指南，涵盖历史、游览方式、周边美食、遗产景点与行程规划——全部从 Porta de Santiago 城门展开。',
    },
    faqEyebrow: '常见问题 · 抵达前的解答',
    faqHeading: '抵达前的解答',
    faqIntro: '游客前往 A Famosa 前常问的问题——开放时间、位置与实用事项。',
    faq: [
      {
        q: 'A Famosa 堡垒由谁建造、建于哪一年？',
        a: 'Tourism Malaysia 指出，A Famosa 堡垒由葡萄牙人于 1511 年在阿方索·德·阿尔布克尔克麾下建造。Porta de Santiago 是至今仍可见的堡垒城门之一。',
      },
      {
        q: '这座城门与 A Famosa Resort 是同一处吗？',
        a: '歷史的 Porta de Santiago 城门位于马六甲市中心班达希里尔的 Jln Kota。A Famosa Resort 是另一处目的地；请使用城门地图链接，以免去错地方。',
      },
      {
        q: '进入 A Famosa 免费吗？',
        a: '免费。Porta de Santiago 的开放区域无需门票即可参观。附近的博物馆或收费景点各有其收费与开放时间。',
      },
      {
        q: '在 A Famosa 停留多久合适？',
        a: '约 30–60 分钟足以观看城门、拍照并阅读歷史背景。若还想步行至圣保罗山及附近遗产区，建议预留约 1.5–2 小时。',
      },
      {
        q: '何时前来最佳？',
        a: '清晨或傍晚通常更适合散步与拍照。正午可能偏热，因为部分开阔区域遮荫有限。',
      },
      {
        q: '可以从马六甲中央车站乘巴士前来吗？',
        a: '可以。请查阅 BAS.MY 马六甲路网图，选择前往市中心的路线与站点，再规划前往 Jln Kota 的接驳。路线与班次可能变动；本指南不保证固定发车时间。',
      },
      {
        q: 'A Famosa 附近有停车场吗？',
        a: '班达希里尔周边、购物中心及遗产区附近均有公共与商业停车场。周末与假日很快停满；请依指示牌与当地停车支付方式操作。',
      },
      {
        q: '有哪些景点可步行到达？',
        a: '圣保罗山与教堂非常近。荷兰红场、红屋、独立宣言纪念馆与马六甲苏丹王朝博物馆也都在遗产区内，容易并入同一条步行路线。',
      },
      {
        q: 'A Famosa 还有哪些名称？',
        a: '这座仍矗立的城门称为 Porta de Santiago。它也被称为 Gerbang A Famosa 或马六甲葡萄牙堡垒城门，指 1511 年征服后兴建的原始堡垒。',
      },
      {
        q: 'Porta de Santiago 的开放时间是几点？',
        a: 'Google 地图显示 24 小时开放（核对于 2026 年 10 月 19 日）。这指的是开放的城门区域；附近博物馆有各自时段。白天前往更易看清建筑结构与路线，并须遵守当地临时关闭通告。',
      },
      {
        q: 'Porta de Santiago 的确切位置在哪里？',
        a: '位于马来西亚马六甲 75000 班达希里尔 Jln Kota。坐标约为北纬 2.1916、东经 102.2503，加号码为 57R2+P4 Malacca——若地图应用支持，会很有用。',
      },
      {
        q: 'A Famosa 在 Google 上的评分是多少？',
        a: '截至 2026 年 10 月 19 日，A Famosa 的 Google 列表显示约 4.4／5 星，基于 19,768 条评价。数字会随时间变动，规划行程前请查阅最新列表。',
      },
    ],
  },
};
