import type { Locale } from './types';

const googlePrivacy = 'https://policies.google.com/technologies/partner-sites';
const analyticsOptOut = 'https://tools.google.com/dlpage/gaoptout';
const viatorPrivacy = 'https://www.viator.com/support/privacyPolicy';

interface PrivacyPage {
  path: string;
  title: string;
  description: string;
  htmlLang: string;
  ogLocale: string;
  languageLabel: string;
  sections: { heading: string; body: string; link?: { label: string; href: string } }[];
}

export const privacyPages: Record<Locale, PrivacyPage> = {
  ms: {
    path: '/privacy/',
    title: 'Privasi dan kuki',
    description: 'Cara panduan pelawat ini menggunakan Google Analytics dan Google Maps, serta cara pautan afiliasi Viator berfungsi.',
    htmlLang: 'ms-MY',
    ogLocale: 'ms_MY',
    languageLabel: 'Bahasa',
    sections: [
      {
        heading: 'Analitik di laman ini',
        body: 'Kami menggunakan Google Analytics 4 untuk memahami halaman yang dilawati dan cara panduan ini digunakan. Teg Google dimuatkan apabila halaman dibuka. Google menerima data seperti URL halaman dan maklumat pelayar serta peranti, dan boleh menganggarkan lokasi umum. Kuki pihak pertama seperti _ga boleh membezakan pelawat dan sesi.',
        link: { label: 'Cara Google menggunakan maklumat ini', href: googlePrivacy },
      },
      {
        heading: 'Peta Google',
        body: 'Halaman utama memaparkan peta Google Maps. Apabila peta dimuatkan, pelayar anda menyambung kepada Google, yang boleh menerima maklumat seperti alamat IP anda.',
      },
      {
        heading: 'Pautan afiliasi Viator',
        body: 'Jika anda memilih pautan afiliasi, anda meninggalkan laman ini dan membuka Viator. Pautan itu mengandungi kod rujukan. Viator boleh menggunakan kukinya sendiri untuk mengaitkan tempahan yang layak dengan laman ini dalam tempoh sehingga 30 hari. Kami mungkin menerima komisen tanpa kos tambahan kepada anda. Butiran tempahan dan bayaran dimasukkan di Viator.',
        link: { label: 'Pernyataan privasi dan kuki Viator', href: viatorPrivacy },
      },
      {
        heading: 'Pilihan kuki anda',
        body: 'Laman ini belum menyediakan tetapan persetujuan analitik sendiri. Anda boleh menyekat atau memadam kuki dalam tetapan pelayar anda, atau menggunakan alat tambah Google untuk memilih keluar daripada Google Analytics. Pilihan kuki Viator diuruskan di Viator.',
        link: { label: 'Alat tambah untuk memilih keluar daripada Google Analytics', href: analyticsOptOut },
      },
    ],
  },
  en: {
    path: '/en/privacy/',
    title: 'Privacy and cookies',
    description: 'How this visitor guide uses Google Analytics and Google Maps, and how Viator affiliate links work.',
    htmlLang: 'en',
    ogLocale: 'en_US',
    languageLabel: 'English',
    sections: [
      {
        heading: 'Analytics on this site',
        body: 'We use Google Analytics 4 to understand which pages visitors read and how they use this guide. The Google tag loads when you open a page. Google receives information such as the page URL and browser and device details, and can infer your approximate location. First-party cookies such as _ga can distinguish visitors and sessions.',
        link: { label: 'How Google uses this information', href: googlePrivacy },
      },
      {
        heading: 'Google Maps',
        body: 'The home page embeds a Google map. When the map loads, your browser connects to Google, which can receive information such as your IP address.',
      },
      {
        heading: 'Viator affiliate links',
        body: 'If you follow an affiliate link, you leave this site and open Viator. The link contains a referral code. Viator may use its own cookies to credit eligible bookings to this site for up to 30 days. We may earn a commission at no extra cost to you. You enter booking and payment details on Viator.',
        link: { label: 'Viator’s privacy and cookies statement', href: viatorPrivacy },
      },
      {
        heading: 'Your cookie choices',
        body: 'This site currently has no on-site analytics consent control. You can block or delete cookies in your browser settings or use Google’s browser add-on to opt out of Google Analytics. You can manage Viator’s cookies in its own settings.',
        link: { label: 'Google Analytics opt-out browser add-on', href: analyticsOptOut },
      },
    ],
  },
  zh: {
    path: '/zh/privacy/',
    title: '隐私与 Cookie',
    description: '了解本游览指南如何使用 Google Analytics 和 Google 地图，以及 Viator 联盟链接如何运作。',
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    languageLabel: '中文',
    sections: [
      {
        heading: '本站的访问分析',
        body: '我们使用 Google Analytics 4 了解访客浏览了哪些页面，以及如何使用本指南。打开页面时会加载 Google 标签。Google 会收到页面网址、浏览器和设备等信息，并可推断大致位置。_ga 等第一方 Cookie 可用于区分访客和访问会话。',
        link: { label: 'Google 如何使用这些信息', href: googlePrivacy },
      },
      {
        heading: 'Google 地图',
        body: '首页嵌入了 Google 地图。加载地图时，浏览器会连接 Google。Google 可能收到你的 IP 地址等信息。',
      },
      {
        heading: 'Viator 联盟链接',
        body: '点击联盟链接后，你会离开本站并前往 Viator。链接含有推荐识别码。Viator 可能使用自己的 Cookie，在最长 30 天内将符合条件的预订归因给本站。我们可能获得佣金，你无需因此额外付费。预订及付款资料在 Viator 输入。',
        link: { label: 'Viator 的隐私与 Cookie 声明', href: viatorPrivacy },
      },
      {
        heading: '你的 Cookie 选择',
        body: '本站目前没有站内访问分析同意选项。你可以在浏览器设置中阻止或删除 Cookie，或使用 Google 的浏览器插件停用 Google Analytics。Viator 的 Cookie 选项由 Viator 管理。',
        link: { label: 'Google Analytics 停用浏览器插件', href: analyticsOptOut },
      },
    ],
  },
};
