import type { Locale } from './types';

export const MELAKA_MAP_SLUG = 'melaka-travel-map';

export function melakaMapPath(locale: Locale): string {
  return `${locale === 'ms' ? '' : `/${locale}`}/${MELAKA_MAP_SLUG}/`;
}

export const mapCopy = {
  "ms": {
    "title": "Peta Melaka dari A Famosa: 5 laluan pilihan",
    "h1": "Peta Melaka dari A Famosa untuk 5 laluan pilihan",
    "description": "Pilih 5 laluan dari A Famosa dengan peta Melaka, masa perjalanan, tip tiket dan pilihan jalan kaki, alam, pantai, keluarga atau desa.",
    "link": "Peta Melaka dan lima laluan",
    "intro": "Berpangkalan di Bandar Melaka? Pisahkan lawatan berjalan kaki di Banda Hilir daripada perjalanan berkereta ke Ayer Keroh, pesisir dan Jasin. Pilih satu laluan mengikut cuaca, masa dan cara anda bergerak.",
    "mapTitle": "Peta lima laluan",
    "mapAlt": "Peta skematik menunjukkan pesisir di barat laut, Ayer Keroh di timur laut dan Duyong, Merlimau serta Jasin di sebelah timur. Peta kecil menunjukkan dua laluan berjalan kaki di pusat bandar.",
    "mapNote": "Utara di atas. Garis putus-putus menunjukkan urutan hentian, tanpa skala. Anggaran masa mengambil kira perjalanan biasa. Tambah masa apabila trafik sesak.",
    "city": "Pusat bandar",
    "coast": "Selat Melaka",
    "core": "Banda Hilir",
    "north": "U",
    "routeTitle": "Pilih laluan",
    "tipsTitle": "Tip praktikal sebelum bertolak",
    "faqTitle": "Soalan lazim",
    "sourceTitle": "Semak maklumat lawatan",
    "tips": [
      [
        "Masa dan cuaca",
        "Pilih Bukit St. Paul atau denai botani pada awal pagi. Pindahkan pantai ke hari lain jika ada amaran ribut petir. Semak ramalan METMalaysia sebelum bertolak."
      ],
      [
        "Tiket dan masa masuk",
        "Semak jeti, waktu masuk terakhir dan jadual operasi sebelum menentukan laluan. Untuk galeri dan muzium di Jasin, telefon sebelum meninggalkan bandar."
      ],
      [
        "Dokumen dan salinan",
        "Semak syarat pasport, visa dan MDAC mengikut kewarganegaraan serta status perjalanan anda. Simpan salinan luar talian bagi tiket, alamat penginapan dan maklumat insurans."
      ],
      [
        "Pengangkutan, bayaran dan telefon",
        "Gunakan e-hailing di bandar dan atur kereta pergi balik untuk pantai atau desa. Bawa sedikit ringgit untuk gerai, semak bayaran kad di kaunter dan simpan peta luar talian. Malaysia menggunakan soket jenis G."
      ],
      [
        "Keselamatan dan adab",
        "Berpakaian sopan ketika memasuki rumah ibadat, ikut papan tanda setempat dan elakkan denai atau kawasan pantai yang ditutup. Nombor kecemasan Malaysia ialah 999."
      ]
    ],
    "faq": [
      {
        "q": "Laluan mana sesuai jika saya cuma ada separuh hari?",
        "a": "Pilih laluan warisan. Mulakan di Porta de Santiago dan habiskan di Jonker Walk. Peruntukkan 2½–3½ jam untuk berjalan dan berhenti makan ringan. Jika hanya ada sejam, utamakan gerbang, bukit dan Dataran Belanda."
      },
      {
        "q": "Bolehkah saya melawat tanpa kereta?",
        "a": "Ya. Laluan warisan dan keluarga boleh dibuat dengan berjalan kaki selepas tiba di Banda Hilir. Gunakan e-hailing untuk Ayer Keroh. Untuk pantai dan desa, atur kenderaan pergi balik sebelum meninggalkan bandar."
      },
      {
        "q": "Apa pilihan paling mudah dengan kereta sorong?",
        "a": "Pilih laluan keluarga dan semak akses kereta sorong di menara, muzium dan jeti. Di laluan warisan, guna Jalan Kota untuk memintas tangga Bukit St. Paul. Sampai ke tebing sungai melalui lintasan dan laluan awam."
      },
      {
        "q": "Bagaimana jika hari lawatan hujan?",
        "a": "Jika hujan berterusan atau ada ribut petir, tukar pantai dan denai kepada muzium yang disahkan buka. Semak status pelayaran sebelum ke jeti. Jadualkan semula galeri luar bandar jika belum dapat mengesahkan akses."
      }
    ],
    "links": [
      "Ramalan dan amaran METMalaysia",
      "Imigresen Malaysia · MDAC",
      "Tourism Malaysia · Maklumat perjalanan",
      "Portal kerajaan · Talian kecemasan 999"
    ]
  },
  "en": {
    "title": "Melaka Travel Map from A Famosa: 5 Routes",
    "h1": "Melaka Travel Map from A Famosa: 5 Routes",
    "description": "Plan five Melaka routes with a map, travel times and ticket tips for the old town, Ayer Keroh, the coast, family outings and Jasin.",
    "link": "Melaka travel map and five routes",
    "intro": "Staying in Melaka city? Keep the walkable stops in Banda Hilir together, then plan separate drives to Ayer Keroh, the coast and Jasin. Choose one route based on your time, transport and the weather.",
    "mapTitle": "Five routes on the map",
    "mapAlt": "Schematic showing the coast to the northwest, Ayer Keroh to the northeast and Duyong, Merlimau and Jasin to the east. An inset shows the two walks in central Melaka.",
    "mapNote": "North is up. Dashed lines show stop order. The map is schematic and has no scale. Allow extra travel time in traffic.",
    "city": "Central Melaka",
    "coast": "Strait of Malacca",
    "core": "Banda Hilir",
    "north": "N",
    "routeTitle": "Choose your route",
    "tipsTitle": "Before you go",
    "faqTitle": "Frequently asked questions",
    "sourceTitle": "Check visitor information",
    "tips": [
      [
        "Timing and weather",
        "Do St Paul’s Hill or the botanical trails early. Move the beaches to another day if thunderstorms are forecast. Check METMalaysia before you set out."
      ],
      [
        "Tickets and last entry",
        "Check the jetty, last admission and opening schedule before setting your route. Call the gallery and museum in Jasin district before you leave the city."
      ],
      [
        "Travel documents and copies",
        "Check passport, visa and MDAC requirements for your nationality and travel status. Keep offline copies of tickets, your accommodation address and insurance details."
      ],
      [
        "Transport, payments and your phone",
        "Use ride-hailing in the city and arrange return transport for the coast or countryside. Carry some ringgit for stalls, check card payment at counters and save an offline map. Malaysia uses Type G sockets."
      ],
      [
        "Safety and etiquette",
        "Dress modestly inside places of worship, follow posted notices and stay out of closed trails or beach areas. Malaysia’s emergency number is 999."
      ]
    ],
    "faq": [
      {
        "q": "Which route works if I only have half a day?",
        "a": "Choose the heritage walk. Start at Porta de Santiago and finish at Jonker Walk. Allow 2½–3½ hours for the walk and a snack stop. With one hour, prioritise the gate, the hill and Dutch Square."
      },
      {
        "q": "Can I visit without a car?",
        "a": "Yes. The heritage and family routes are walkable once you reach Banda Hilir. Use a ride to Ayer Keroh. For the beaches and countryside, arrange return transport before leaving the city."
      },
      {
        "q": "Which option is easiest with a stroller?",
        "a": "Choose the family route and check stroller access at the tower, museum and jetty. On the heritage route, use Jalan Kota to bypass the steps up St Paul’s Hill. Use crossings and public paths to reach the riverbank."
      },
      {
        "q": "What can I do if it rains?",
        "a": "If rain persists or thunderstorms are forecast, swap the beaches and trails for a museum you have confirmed is open. Check whether boats are running before heading to the jetty. Move the rural gallery to another day if you cannot confirm access."
      }
    ],
    "links": [
      "METMalaysia forecasts and warnings",
      "Malaysia Immigration · MDAC",
      "Tourism Malaysia · Travel information",
      "Government portal · 999 emergency line"
    ]
  },
  "zh": {
    "title": "马六甲旅游地图｜从圣地亚哥城门出发的 5 条路线",
    "h1": "马六甲旅游地图：从圣地亚哥城门出发的 5 条路线",
    "description": "用马六甲旅游地图挑选老城人文、爱极乐生态、海峡滨海、亲子河畔和野新乡野五条路线，查看各站停留时间、交通与票务。",
    "link": "马六甲旅游地图与五条路线",
    "intro": "住在马六甲市区，可把怡力区能步行的景点放在一起，再分开安排爱极乐、海岸与野新的乘车行程。按时间、交通和天气挑一条，就能直接看每一站怎么走、要不要先查票。",
    "mapTitle": "五条路线地图",
    "mapAlt": "示意图标出西北侧海岸、东北侧爱极乐，以及东侧的杜勇、万里茂和野新。局部放大图展示马六甲老城区的两条步行路线。",
    "mapNote": "上方为北，虚线表示游览顺序。地图为地理示意，未按比例绘制。遇堵车请多留时间。",
    "city": "马六甲市中心",
    "coast": "马六甲海峡",
    "core": "怡力区",
    "north": "北",
    "routeTitle": "选择路线",
    "tipsTitle": "出发前的实用提醒",
    "faqTitle": "常见问题",
    "sourceTitle": "查询开放与票务",
    "tips": [
      [
        "时段与天气",
        "圣保罗山和植物园步道宜安排在清晨。若有雷暴预警，把海边改到别天。出发前查看马来西亚气象局预报。"
      ],
      [
        "门票与最晚入场",
        "安排行程前核对游船码头、最晚入场与开放时段。前往野新县的展馆和博物馆，建议离开市区前电话确认。"
      ],
      [
        "证件与备份",
        "按国籍和旅行身份查护照、签证与马来西亚电子入境卡（MDAC）要求，离线保存票券、住宿地址和保险信息。"
      ],
      [
        "交通、支付和手机",
        "市区可打网约车，海岸和乡野建议预先安排往返车辆。带少量令吉到小摊消费，在售票处先问能否刷卡，提前下载离线地图。马来西亚使用英式 G 型插座。"
      ],
      [
        "安全与礼仪",
        "进入宗教场所穿着得体，遵循现场告示，绕开封闭步道或海滩区域。马来西亚紧急电话是 999。"
      ]
    ],
    "faq": [
      {
        "q": "只有半天，哪条路线最值得先走？",
        "a": "先走老城人文线。从圣地亚哥城门到鸡场街，连散步和小吃约 2.5–3.5 小时。若只剩一小时，优先看城门、圣保罗山和荷兰红场。"
      },
      {
        "q": "不自驾能完成这些路线吗？",
        "a": "可以。到怡力区后，人文线和亲子线都能步行。去爱极乐可搭网约车，滨海和乡野线路则建议离开市区前安排好往返车辆。"
      },
      {
        "q": "推婴儿车走哪条更方便？",
        "a": "可选亲子河畔线，先确认观景塔、博物馆和码头的推车通行安排。走人文线时，可以从城门沿 Jalan Kota 绕开圣保罗山台阶，经人行过街处与公共道路到河边。"
      },
      {
        "q": "出发当天遇到雨，行程怎么改？",
        "a": "持续下雨或有雷暴预警时，可把海滩和林间步道换成已确认开门的博物馆。准备乘船先确认当天运行情况。乡野展馆若无法确认开放，可改天再去。"
      }
    ],
    "links": [
      "马来西亚气象局 · 预报与警报",
      "马来西亚移民局 · 电子入境卡",
      "马来西亚旅游局 · 实用旅行信息",
      "马来西亚政府门户 · 999 紧急电话"
    ]
  }
} satisfies Record<Locale, {
  title: string;
  h1: string;
  description: string;
  link: string;
  intro: string;
  mapTitle: string;
  mapAlt: string;
  mapNote: string;
  city: string;
  coast: string;
  core: string;
  north: string;
  routeTitle: string;
  tipsTitle: string;
  faqTitle: string;
  sourceTitle: string;
  tips: [string, string][];
  faq: { q: string; a: string }[];
  links: string[];
}>;

type Translation = [ms: string, en: string, zh: string];

export const mapRoutes = [
  {
    "id": "heritage",
    "mark": "H",
    "color": "#913a30",
    "title": [
      "Warisan Banda Hilir",
      "Banda Hilir heritage walk",
      "怡力老城人文线"
    ],
    "plan": [
      "2½–3½ jam · berjalan kaki dari Porta de Santiago ke Jonker Walk",
      "2½–3½ hours · walk from Porta de Santiago to Jonker Walk",
      "2.5–3.5 小时 · 从圣地亚哥城门步行至鸡场街"
    ],
    "intro": [
      "Pilihan pertama untuk memahami sejarah kota dalam satu pagi. Mulakan awal supaya pendakian ke Bukit St. Paul lebih selesa.",
      "A good first morning in Melaka, with several layers of the city’s history within walking distance. Start early for a cooler climb up St Paul’s Hill.",
      "第一次来马六甲，可用一个上午看懂老城几段历史。早点出门，爬圣保罗山时更凉快。"
    ],
    "stops": [
      [
        "porta-de-santiago",
        [
          "Porta de Santiago",
          "Porta de Santiago",
          "圣地亚哥城门"
        ],
        [
          "Datang awal dan luangkan 15–25 minit melihat gerbang yang tinggal daripada kubu Portugis. Kawasan luar percuma dan boleh dikunjungi terus.",
          "Come early and spend 15–25 minutes looking at the surviving Portuguese fort gate. The outdoor visit is free and requires no booking.",
          "早上到访，留 15–25 分钟看葡萄牙堡垒留下的城门。户外参观免费，可直接到访。"
        ]
      ],
      [
        "gereja-st-paul",
        [
          "Runtuhan Gereja St. Paul",
          "St Paul’s Church ruins",
          "圣保罗教堂遗址"
        ],
        [
          "Naik tangga dari gerbang dalam 5–10 minit. Luangkan 20–30 minit pada waktu pagi melihat runtuhan dan batu nisan. Lawatan ke runtuhan percuma, tanpa tempahan.",
          "Allow 5–10 minutes to climb the steps from the gate. Spend 20–30 minutes in the morning at the ruins and gravestones. The ruins are free to visit without booking.",
          "从城门走台阶上山约 5–10 分钟。趁上午留 20–30 分钟看教堂遗址与墓碑，遗址免费，无需预约。"
        ]
      ],
      [
        "dutch-square",
        [
          "Dataran Belanda",
          "Dutch Square",
          "荷兰红场"
        ],
        [
          "Turun ke arah Stadthuys, sekitar 5–10 minit berjalan. Luangkan 20–30 minit di dataran sebelum tengah hari. Dataran percuma. Jika masuk muzium Stadthuys, semak waktu dan tiket PERZIM, dan tambah kira-kira sejam.",
          "Walk downhill towards the Stadthuys for about 5–10 minutes. Spend 20–30 minutes in the square before midday. The square is free. For the museum inside the Stadthuys, check PERZIM’s hours and tickets and add roughly an hour.",
          "下山往荷兰红屋步行约 5–10 分钟，中午前留 20–30 分钟看红场。广场免费。若想参观红屋内的博物馆，先查 PERZIM 开放和票务，再多留约一小时。"
        ]
      ],
      [
        "jonker-walk",
        [
          "Jonker Walk",
          "Jonker Walk",
          "鸡场街"
        ],
        [
          "Seberangi jambatan dari dataran dan berjalan 3–5 minit. Luangkan 45–60 minit lewat pagi untuk rumah kedai dan makan. Jalan awam percuma. Jika mahu pasar malam, kembali petang Jumaat hingga Ahad dan semak notis cuti.",
          "Cross the bridge from the square and walk 3–5 minutes. Set aside 45–60 minutes in the late morning for shophouses and food. The public street is free. For the night market, return on a Friday–Sunday evening and check holiday notices.",
          "从广场过桥步行约 3–5 分钟，上午稍晚留 45–60 分钟逛骑楼、找吃的。公共街道免费。想逛夜市可在周五至周日晚些时候回来，节假日先查公告。"
        ]
      ]
    ],
    "tip": [
      "Jika menggunakan kereta sorong atau tangga licin selepas hujan, ikut Jalan Kota terus dari gerbang ke dataran. Lawatan luar boleh dibuat sendiri. Semak tiket muzium hanya jika mahu masuk.",
      "With a stroller or after rain, use Jalan Kota from the gate straight to the square to bypass the hill steps. Visit the outdoor stops independently and check museum tickets if you plan to go inside.",
      "推婴儿车或雨后台阶湿滑时，从城门沿 Jalan Kota 直走红场，绕开山坡台阶。户外各站可自助游览，进馆才需查票。"
    ],
    "sources": [
      [
        "https://www.malaysia.travel/explore/dutch-square",
        [
          "Tourism Malaysia · Dataran Belanda dan Bukit St. Paul",
          "Tourism Malaysia · Dutch Square and St Paul’s Hill",
          "马来西亚旅游局 · 荷兰红场与圣保罗山"
        ]
      ],
      [
        "https://storage.ebrochures.malaysia.travel/storage/Melaka_Map_Guide_IDB_small.pdf#page=1",
        [
          "Peta warisan Tourism Malaysia (PDF)",
          "Tourism Malaysia heritage map (PDF)",
          "马来西亚旅游局老城地图（PDF）"
        ]
      ],
      [
        "https://perzim.gov.my/muzium-galeri/",
        [
          "PERZIM · Muzium dan galeri",
          "PERZIM · Museums and galleries",
          "马六甲博物馆机构 PERZIM · 馆舍目录"
        ]
      ]
    ]
  },
  {
    "id": "nature",
    "mark": "E",
    "color": "#24543e",
    "title": [
      "Alam Ayer Keroh",
      "Ayer Keroh nature route",
      "爱极乐生态线"
    ],
    "plan": [
      "5–6 jam · keluar dari Banda Hilir dan kembali dengan kereta",
      "5–6 hours · return drive from Banda Hilir",
      "5–6 小时 · 从怡力区乘车往返"
    ],
    "intro": [
      "Gabungkan laluan hutan, beberapa zon zoo dan pemerhatian rama-rama dalam satu kawasan. Mulakan dengan taman semasa cuaca masih sejuk.",
      "Combine a forest walk, a few zoo exhibits and butterfly watching in the same district. Start at the garden while it’s cooler.",
      "把林间步道、动物园精选展区和蝴蝶观察放在同一区域。趁早上较凉快，先走植物园。"
    ],
    "stops": [
      [
        "melaka-botanical-garden",
        [
          "Taman Botanikal Melaka",
          "Melaka Botanical Garden",
          "马六甲植物园"
        ],
        [
          "Pandu 25–40 minit dari Banda Hilir. Pilih laluan pendek 45–60 minit pada waktu pagi. Untuk denai awam, ikut notis di pintu masuk. Semak caj atau tempahan hanya jika mahu aktiviti berpengendali.",
          "Drive 25–40 minutes from Banda Hilir. Pick a short 45–60 minute trail in the morning. Follow entrance notices for public paths and check fees or bookings for any organised activities you want to join.",
          "从怡力区乘车约 25–40 分钟，上午选一条 45–60 分钟的短步道。公共步道以入口告示为准，参加园内另行运营的活动再查费用及预约。"
        ]
      ],
      [
        "melaka-zoo",
        [
          "Zoo Melaka",
          "Zoo Melaka",
          "马六甲动物园"
        ],
        [
          "Peruntukkan 5–10 minit berkereta antara pintu masuk. Menjelang lewat pagi pilih beberapa zon untuk 75–105 minit. Kemasukan berbayar. Semak saluran zoo untuk tiket dan jadual hari lawatan.",
          "Allow 5–10 minutes by car between entrances. In the late morning, choose a few areas and spend 75–105 minutes. Admission is paid. Check the zoo’s listings for tickets and schedules on your date.",
          "两个入口之间乘车约 5–10 分钟。上午稍晚到园，挑几个展区逛 75–105 分钟。入园需购票，先查园方当日票务和活动安排。"
        ]
      ],
      [
        "butterfly-reptile-sanctuary",
        [
          "Taman Rama-Rama dan Reptilia Melaka",
          "Melaka Butterfly and Reptile Sanctuary",
          "马六甲蝴蝶与爬行动物园"
        ],
        [
          "Sambung 5–15 minit berkereta ke arah susur Ayer Keroh. Luangkan 45–75 minit pada awal petang, bermula di ruang rama-rama. Kemasukan berbayar. Semak tiket rasmi dan waktu masuk terakhir.",
          "Drive another 5–15 minutes towards the Ayer Keroh interchange. Spend 45–75 minutes in the early afternoon, starting in the butterfly enclosure. Admission is paid. Check official tickets and last entry.",
          "再往爱极乐高速出入口方向乘车约 5–15 分钟。午后早些到，先看蝴蝶区，合计留 45–75 分钟。入园需购票，可先查园方票务和最晚入园时间。"
        ]
      ]
    ],
    "tip": [
      "Asingkan masa untuk makan dan 25–45 minit untuk kembali. Jika hujan lebat, gugurkan denai dan semak semula operasi tarikan. Jika datang ketika cuti, semak tiket zoo dan taman rama-rama dahulu sebelum menetapkan jadual.",
      "Allow for lunch and 25–45 minutes to get back. In heavy rain, skip the trail and check which attractions are operating. During holidays, check zoo and sanctuary tickets before fixing your schedule.",
      "留好午饭时间与 25–45 分钟回城时间。遇大雨，先取消步道，再查各园是否正常营业。假日先查动物园和蝴蝶园票务，再确定出发时间。"
    ],
    "sources": [
      [
        "https://bernama.com/en/news.php?id=2531531",
        [
          "Bernama · Maklumat MPHTJ tentang Taman Botanikal",
          "Bernama · Municipal council on the Botanical Garden",
          "马来西亚国家新闻社 · 地方议会谈植物园"
        ]
      ],
      [
        "https://www.malaysia.travel/explore/zoo-melaka",
        [
          "Tourism Malaysia · Zoo Melaka",
          "Tourism Malaysia · Zoo Melaka",
          "马来西亚旅游局 · 马六甲动物园"
        ]
      ],
      [
        "https://www.butterflyreptile.com/pages/tickets-1",
        [
          "Tiket rasmi taman rama-rama",
          "Official sanctuary tickets",
          "蝴蝶园官方票务"
        ]
      ]
    ]
  },
  {
    "id": "coast",
    "mark": "C",
    "color": "#1e5e79",
    "title": [
      "Pesisir Selat Melaka",
      "Strait of Malacca coast",
      "马六甲海峡滨海线"
    ],
    "plan": [
      "5–6 jam · pandu dari Banda Hilir ke Pengkalan Balak dan kembali",
      "5–6 hours · drive from Banda Hilir to Pengkalan Balak and back",
      "5–6 小时 · 从怡力区乘车至彭加兰峇叻再返回"
    ],
    "intro": [
      "Susuri pesisir dari pinggir bandar ke pantai Alor Gajah. Mulakan awal petang dan simpan masa menjelang senja untuk kampung nelayan.",
      "Follow the coast from the edge of the city to the beaches of Alor Gajah. Leave in the early afternoon and save the light before sunset for the fishing village.",
      "从市郊沿海岸一路玩到阿罗牙也。午后早些出发，把日落前的光线留给最后一站的渔村。"
    ],
    "stops": [
      [
        "pantai-klebang",
        [
          "Pantai Klebang",
          "Pantai Klebang",
          "吉里望海滩"
        ],
        [
          "Pandu 20–35 minit dari Banda Hilir. Luangkan 30–45 minit awal petang di ruang tepi laut awam. Tiada tempahan untuk bersiar. Makanan dan aktiviti vendor dicaj berasingan.",
          "Drive 20–35 minutes from Banda Hilir. Spend 30–45 minutes in the early afternoon on the public waterfront. No booking is needed for a stroll. Food and vendor activities cost extra.",
          "从怡力区乘车约 20–35 分钟，午后早些到，留 30–45 分钟在公共海滨散步。散步无需预约，吃喝和摊主经营的活动另付费。"
        ]
      ],
      [
        "pantai-tanjung-bidara",
        [
          "Pantai Tanjung Bidara",
          "Tanjung Bidara Beach",
          "丹绒比达拉海滩"
        ],
        [
          "Teruskan 30–45 minit berkereta. Luangkan 35–50 minit pada lewat petang untuk berjalan di kawasan perkelahan dan berehat. Akses pantai awam boleh dikunjungi terus. Ikut notis setempat.",
          "Continue for 30–45 minutes by car. In the late afternoon, spend 35–50 minutes walking and resting around the picnic area. Public beach access requires no booking. Follow posted notices.",
          "接着乘车约 30–45 分钟，下午稍晚在野餐区散步、休息 35–50 分钟。公共海滩可直接到访，遵循现场告示。"
        ]
      ],
      [
        "pantai-pengkalan-balak",
        [
          "Pantai Pengkalan Balak",
          "Pengkalan Balak Beach",
          "彭加兰峇叻海滩"
        ],
        [
          "Pandu 10–20 minit lagi ke pesisir kampung nelayan. Luangkan 45–60 minit menjelang matahari terbenam di tepi pantai awam. Tiada tempahan untuk bersiar. Jika mahu makan dahulu, semak waktu kedai.",
          "Drive another 10–20 minutes to the fishing village shore. Allow 45–60 minutes before sunset on the public beach. No booking is needed for a stroll. Check restaurant hours if you want to eat first.",
          "再乘车约 10–20 分钟到渔村海边。日落前留 45–60 分钟走走公共海滩，无需预约。想先吃饭可先确认餐馆营业时间。"
        ]
      ]
    ],
    "tip": [
      "Peruntukkan 45–70 minit untuk pulang. Jika tidak memandu sendiri, atur pemandu pergi balik sebelum bertolak. Jika ada amaran ribut petir atau larangan akses, tukar kepada muzium bandar.",
      "Allow 45–70 minutes for the return. If you aren’t driving, arrange a return driver before leaving. Switch to a city museum if there is a thunderstorm warning or access restriction.",
      "预留 45–70 分钟回城。不开车的话，出发前就约好返程车辆。遇雷暴预警或海边封闭，可改去市区博物馆。"
    ],
    "sources": [
      [
        "https://www.malaysia.travel/index.php/explore/pantai-klebang",
        [
          "Tourism Malaysia · Pantai Klebang",
          "Tourism Malaysia · Pantai Klebang",
          "马来西亚旅游局 · 吉里望海滩"
        ]
      ],
      [
        "https://www.mpag.gov.my/pantai-tanjung-bidara/",
        [
          "Majlis Perbandaran Alor Gajah · Tanjung Bidara",
          "Alor Gajah Municipal Council · Tanjung Bidara",
          "阿罗牙也市议会 · 丹绒比达拉"
        ]
      ],
      [
        "https://www.mpag.gov.my/pantai-pengkalan-balak/",
        [
          "Majlis Perbandaran Alor Gajah · Pengkalan Balak",
          "Alor Gajah Municipal Council · Pengkalan Balak",
          "阿罗牙也市议会 · 彭加兰峇叻"
        ]
      ]
    ]
  },
  {
    "id": "family",
    "mark": "F",
    "color": "#704582",
    "title": [
      "Keluarga di tepi sungai",
      "Family outing by the river",
      "亲子河畔线"
    ],
    "plan": [
      "3–4 jam · berjalan kaki dari Menara Taming Sari ke jeti muara",
      "3–4 hours · walk from Menara Taming Sari to the river-mouth jetty",
      "3–4 小时 · 从旋转观景塔步行至河口码头"
    ],
    "intro": [
      "Lihat bandar dari atas, singgah di muzium kapal dan akhiri dengan pelayaran. Jarak antara tarikan pendek dan mudah disusun dengan satu waktu rehat.",
      "See the city from above, visit the ship museum and end with a cruise. The short walks leave room for a family break.",
      "先登高看城景，再看船形博物馆，最后乘船。各站之间步程短，中间容易留出休息时间。"
    ],
    "stops": [
      [
        "menara-taming-sari",
        [
          "Menara Taming Sari",
          "Menara Taming Sari",
          "马六甲旋转观景塔"
        ],
        [
          "Datang lewat pagi ketika penglihatan baik. Sediakan 30–60 minit termasuk menunggu. Perjalanan menara berbayar. Semak tiket dan operasi sebelum datang, terutama jika cuaca berubah.",
          "Go in the late morning when visibility is good. Allow 30–60 minutes including the queue. The tower ride is paid. Check tickets and operating status before arrival, especially if the weather changes.",
          "上午稍晚、能见度好时到访，连排队预留 30–60 分钟。登塔需购票，天气变化时尤其要先查票务和运行情况。"
        ]
      ],
      [
        "muzium-samudera",
        [
          "Muzium Samudera",
          "Maritime Museum",
          "马六甲海事博物馆"
        ],
        [
          "Berjalan 5–10 minit ke replika Flor de la Mar. Luangkan 45–60 minit sekitar tengah hari. Muzium berbayar. Semak tiket dan akses tangga sebelum membawa kereta sorong.",
          "Walk 5–10 minutes to the Flor de la Mar replica. Spend 45–60 minutes around midday. Museum admission is paid. Check admission and stair access before bringing a stroller.",
          "步行约 5–10 分钟到 Flor de la Mar 仿古船，中午前后留 45–60 分钟。博物馆收费，带婴儿车前先问票务和楼梯通行安排。"
        ]
      ],
      [
        "melaka-river-cruise",
        [
          "Melaka River Cruise · Jeti Dataran Muara",
          "Melaka River Cruise · Dataran Muara jetty",
          "马六甲河游船 · Dataran Muara 河口码头"
        ],
        [
          "Berjalan 3–8 minit ke kaunter Dataran Muara Sungai Melaka. Rancang perjalanan bot kira-kira 45 minit pada petang, dengan masa tambahan untuk beratur. Beli tiket daripada pengendali dan semak jeti pada tiket.",
          "Walk 3–8 minutes to the Dataran Muara Sungai Melaka ticket counter. Plan for about 45 minutes on the boat in the afternoon, plus queue time. Buy from the operator and check which jetty your ticket lists.",
          "步行约 3–8 分钟到 Dataran Muara Sungai Melaka 售票处。下午船程约 45 分钟，另外留出排队时间。在运营方渠道购票，并核对票上的上船码头。"
        ]
      ]
    ],
    "tip": [
      "Pilih Dataran Muara semasa menyemak pelayaran laluan ini. Beli awal melalui saluran rasmi jika pilihan jeti dan waktu sesuai pada hujung minggu. Jika anak penat atau bot tergendala, berhenti selepas muzium atau bersiar sekejap di tebing.",
      "Look for Dataran Muara when planning this cruise. On weekends, book through the operator ahead if the jetty and time shown suit your plans. If the children are tired or boats are delayed, finish at the museum or take a short riverside walk.",
      "这条路线查船票时请选择 Dataran Muara 河口码头。周末若官方渠道显示的码头和时间合适，可提前买。孩子累了或游船延误，就在博物馆结束，或在河边走一小段。"
    ],
    "sources": [
      [
        "https://www.menaratamingsari.com/plan-your-visit/",
        [
          "Menara Taming Sari · Rancang lawatan",
          "Menara Taming Sari · Plan your visit",
          "旋转观景塔 · 官方游览说明"
        ]
      ],
      [
        "https://perzim.gov.my/muzium-galeri/",
        [
          "PERZIM · Muzium Samudera",
          "PERZIM · Maritime Museum",
          "PERZIM · 海事博物馆"
        ]
      ],
      [
        "https://melakarivercruise.my/discover/",
        [
          "Melaka River Cruise · Jeti dan lawatan",
          "Melaka River Cruise · Jetties and visits",
          "马六甲河游船 · 官方码头说明"
        ]
      ],
      [
        "https://ticket.melakarivercruise.my/",
        [
          "Tiket rasmi Melaka River Cruise",
          "Official Melaka River Cruise tickets",
          "马六甲河游船官方购票"
        ]
      ]
    ]
  },
  {
    "id": "countryside",
    "mark": "R",
    "color": "#815116",
    "title": [
      "Kampung Duyong dan Jasin",
      "Duyong and Jasin countryside",
      "杜勇与野新乡野线"
    ],
    "plan": [
      "4½–6 jam · kereta dari Banda Hilir melalui Merlimau ke Jasin dan kembali",
      "4½–6 hours · drive from Banda Hilir via Merlimau to Jasin and back",
      "4.5–6 小时 · 从怡力区经万里茂到野新再返回"
    ],
    "intro": [
      "Kenali cerita setempat, rumah kayu tradisional dan kehidupan pertanian di tenggara Melaka. Mulakan dengan panggilan untuk menyemak dua hentian dalaman.",
      "Explore local stories, a traditional timber house and agricultural life southeast of Melaka. Start by calling to confirm the two indoor stops.",
      "到马六甲市东南方向看地方传说、传统木屋和农业生活。出发前先打电话确认两处室内场馆。"
    ],
    "stops": [
      [
        "hang-tuah-well",
        [
          "Perigi Hang Tuah",
          "Hang Tuah Well",
          "汉都亚井"
        ],
        [
          "Pandu 15–25 minit dari Banda Hilir ke Kampung Duyong. Luangkan 15–25 minit pada pagi di sekitar telaga warisan. Lawatan luar tidak memerlukan tempahan. Ikut papan tanda di tapak.",
          "Drive 15–25 minutes from Banda Hilir to Kampung Duyong. Spend 15–25 minutes in the morning around the heritage well. No booking is needed for the outdoor stop. Follow signs on site.",
          "从怡力区乘车约 15–25 分钟到甘榜杜勇。早上留 15–25 分钟看古井，户外停留无需预约，按现场标示参观。"
        ]
      ],
      [
        "demang-abdul-ghani-gallery",
        [
          "Galeri Demang Abdul Ghani",
          "Demang Abdul Ghani Gallery",
          "万里茂村长屋"
        ],
        [
          "Pandu 20–35 minit lagi ke Merlimau. Jika galeri dibuka, luangkan 35–50 minit lewat pagi untuk melihat anjung dan perincian rumah kayu. Telefon PERZIM untuk waktu, tiket dan akses dalaman.",
          "Drive another 20–35 minutes to Merlimau. If the gallery is open, spend 35–50 minutes in the late morning looking at the veranda and timber details. Call PERZIM for hours, fees and interior access.",
          "再乘车约 20–35 分钟到万里茂。若当天开馆，上午稍晚留 35–50 分钟看门廊布局与木构细节。先向 PERZIM 查询开放、票务及室内参观安排。"
        ]
      ],
      [
        "jasin-agriculture-museum",
        [
          "Muzium Pertanian Jasin",
          "Jasin Agriculture Museum",
          "野新农业博物馆"
        ],
        [
          "Dari Merlimau, pandu 20–30 minit ke Jalan Aman di bandar Jasin. Peruntukkan 40–60 minit sekitar tengah hari atau awal petang, mengikut waktu yang disahkan. Tanya PERZIM tentang tiket, waktu masuk terakhir dan lawatan berkumpulan.",
          "Drive 20–30 minutes from Merlimau to Jalan Aman in Jasin. Allow 40–60 minutes around midday or early afternoon, depending on confirmed hours. Ask PERZIM about tickets, last entry and group visits.",
          "从万里茂乘车约 20–30 分钟到野新镇 Jalan Aman。按确认后的开放时间，安排中午前后或午后早些时候参观 40–60 分钟。票务、最晚入场及团体安排向 PERZIM 查询。"
        ]
      ]
    ],
    "tip": [
      "Sediakan 35–55 minit untuk pulang dan singgah makan di Merlimau atau Jasin. Jika satu galeri tutup, pilih satu tempat yang telah disahkan dan luangkan lebih masa untuk makan di pekan, atau tukar hari jika kedua-duanya tutup. Atur kenderaan untuk seluruh gelung.",
      "Set aside 35–55 minutes for the return and stop for lunch in Merlimau or Jasin. If one museum is closed, visit the confirmed stop and take more time over lunch. Pick another day if both are closed. Arrange a car for the entire loop.",
      "留 35–55 分钟返城，并在万里茂或野新安排午饭。一馆不开，就参观已确认开放的一馆、在镇上悠闲吃饭；两馆都关可另择一天。车辆最好一次安排好全程。"
    ],
    "sources": [
      [
        "https://www.promotemalaysia.com.tw/spot_detail.aspx?class_id=8&data_id=197",
        [
          "Tourism Malaysia · Perigi Hang Tuah",
          "Tourism Malaysia · Hang Tuah Well",
          "马来西亚观光局 · 汉都亚井"
        ]
      ],
      [
        "https://www.melakahariini.my/apa-ada-di-istana-merlimau/",
        [
          "Melaka Hari Ini · Galeri Demang Abdul Ghani",
          "Melaka Hari Ini · Demang Abdul Ghani Gallery",
          "Melaka Hari Ini · 万里茂村长屋"
        ]
      ],
      [
        "https://www.malaysia-traveller.com/jasin-agricultural-museum.html",
        [
          "Lokasi Muzium Pertanian Jasin",
          "Jasin Agriculture Museum location",
          "野新农业博物馆位置资料"
        ]
      ],
      [
        "https://perzim.gov.my/",
        [
          "PERZIM · Semakan lawatan muzium",
          "PERZIM · Museum visit enquiries",
          "PERZIM · 馆舍开放咨询"
        ]
      ]
    ]
  }
] satisfies {
  id: string;
  mark: string;
  color: string;
  title: Translation;
  plan: Translation;
  intro: Translation;
  stops: [slug: string, name: Translation, details: Translation][];
  tip: Translation;
  sources: [url: string, label: Translation][];
}[];
