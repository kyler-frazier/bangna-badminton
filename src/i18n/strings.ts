// All site text lives here, one block per language.
// Text comes from the court's owners. Don't write new site text; use lorem ipsum until
// they provide it.

export const languages = {
  th: { name: 'ไทย', flag: 'th', hreflang: 'th' },
  en: { name: 'English', flag: 'gb', hreflang: 'en' },
  zh: { name: '中文', flag: 'cn', hreflang: 'zh-Hans' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'th';
export type Page = '';

// The owners' about text. Use it verbatim. th/zh are translations of the English:
// formal but light-hearted.
const aboutEn =
  "Hello! We're glad you're here! We are a small family run business that has been running our local badminton court for over 25 years. For 3 generations of our family, we have been serving everyone, ranging from local regulars to first-time international visitors. While we may not have the most modern or futuristic facilities, we are fortunate to have such amazing staff and community who care about this third place. Our mission is to make this place a comfortable, inviting, and inclusive space for all to enjoy badminton together, including you! We hope to see you soon!";

const aboutTh =
  'สวัสดี! เราดีใจที่คุณแวะมาที่นี่! เราเป็นธุรกิจครอบครัวเล็ก ๆ ที่ดูแลสนามแบดมินตันประจำชุมชนของเรามากว่า 25 ปี ตลอดสามรุ่นของครอบครัว เราได้ต้อนรับทุกคน ตั้งแต่ลูกค้าประจำในละแวกนี้ไปจนถึงผู้มาเยือนจากต่างประเทศที่มาเป็นครั้งแรก แม้สนามของเราอาจไม่ได้ทันสมัยหรือล้ำยุคที่สุด แต่เราโชคดีที่มีทีมงานและชุมชนแสนดีที่ใส่ใจสถานที่แห่งนี้ ซึ่งเป็นพื้นที่พบปะนอกบ้านและที่ทำงานของใครหลายคน พันธกิจของเราคือการทำให้ที่นี่เป็นพื้นที่ที่สบาย น่าแวะมา และเปิดกว้างสำหรับทุกคนที่อยากมาเล่นแบดมินตันด้วยกัน รวมถึงคุณด้วย! แล้วพบกันเร็ว ๆ นี้นะ!';
const aboutZh =
  '您好！很高兴您来到这里！我们是一家小小的家族企业，经营本地的羽毛球场已有二十五年多。三代人以来，我们一直用心接待每一位客人，既有本地的老主顾，也有初次到访的国际朋友。虽然我们的设施或许不是最现代、最新潮的，但我们很幸运，拥有一群出色的员工和社区伙伴，他们都珍惜这个家与工作之外的“第三空间”。我们的使命，是让这里成为一个舒适、温馨、包容的地方，让每个人都能一起享受羽毛球的乐趣——当然也包括您！期待与您早日相见！';

// Alt text for the about photo.
const aboutPhotoAlt = {
  en: 'first and second generation court owners',
  th: 'เจ้าของสนามรุ่นที่หนึ่งและรุ่นที่สอง',
  zh: '第一代和第二代球场主人',
};

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

// icon: one of the names in src/components/Icon.astro. href '' = plain text, no link.
const mapsLink = 'https://maps.app.goo.gl/w6sqcanEgUa2eLhC9';
const phoneTh = { icon: 'phone', label: '062 392 8546', href: 'tel:+66623928546' };
const phoneIntl = { icon: 'phone', label: '+66 62 392 8546', href: 'tel:+66623928546' };
const maps = { icon: 'map', label: 'Google Maps', href: mapsLink };
const addressTh = { icon: 'pin', label: '68 ซอย บางนา-ตราด 26 แขวงบางนาใต้ เขตบางนา กรุงเทพมหานคร 10260', href: '' };
const addressEn = { icon: 'pin', label: '68 Bang Na-Trat 26 Alley, Bang Na Tai, Bang Na, Bangkok 10260', href: '' };

// Map embed under the contact links (no API key needed).
export const mapEmbedQuery = 'สนามแบดมินตันบางนา, 68 Bang Na-Trat 26 Alley, Bang Na Tai, Bang Na, Bangkok 10260';

export const strings = {
  th: {
    siteName: 'สนามแบดมินตันบางนา',
    nav: { home: 'หน้าแรก', about: 'เกี่ยวกับเรา', services: 'บริการ', contact: 'ติดต่อเรา' },
    about: aboutTh,
    aboutPhotoAlt: aboutPhotoAlt.th,
    services: {
      title: 'บริการและราคา',
      courtTitle: 'ค่าเช่าสนาม',
      courtUnit: 'ต่อสนาม ต่อชั่วโมง',
      courtRates: [
        { label: 'จันทร์–ศุกร์ 09:00–17:00', price: '120 บาท' },
        { label: 'จันทร์–ศุกร์ 17:00–24:00', price: '160 บาท' },
        { label: 'เสาร์–อาทิตย์ และวันหยุดนักขัตฤกษ์', price: '160 บาท' },
      ],
      rentalTitle: 'บริการเช่าอุปกรณ์',
      rentalUnit: 'ต่อชิ้น ต่อครั้ง',
      rentalItems: [{ label: 'รองเท้าและไม้แบดมินตัน', price: '30 บาท' }],
    },
    contact: [maps, addressTh, phoneTh],
  },
  en: {
    siteName: 'Bangna Badminton',
    nav: { home: 'Home', about: 'About', services: 'Services', contact: 'Contact' },
    about: aboutEn,
    aboutPhotoAlt: aboutPhotoAlt.en,
    services: {
      title: 'Services & Prices',
      courtTitle: 'Court rental',
      courtUnit: 'Per court, per hour',
      courtRates: [
        { label: 'Mon–Fri 09:00–17:00', price: '120 baht' },
        { label: 'Mon–Fri 17:00–24:00', price: '160 baht' },
        { label: 'Sat–Sun and public holidays', price: '160 baht' },
      ],
      rentalTitle: 'Equipment rental',
      rentalUnit: 'Per item, per session',
      rentalItems: [{ label: 'Shoes and rackets', price: '30 baht' }],
    },
    contact: [maps, addressEn, phoneIntl],
  },
  zh: {
    siteName: 'Bangna Badminton', // same as English, no Chinese name
    siteNameLang: 'en',
    nav: { home: '首页', about: '关于我们', services: '服务', contact: '联系我们' },
    about: aboutZh,
    aboutPhotoAlt: aboutPhotoAlt.zh,
    services: {
      title: '服务与价格',
      courtTitle: '场地租用',
      courtUnit: '每片场地每小时',
      courtRates: [
        { label: '周一至周五 09:00–17:00', price: '120 泰铢' },
        { label: '周一至周五 17:00–24:00', price: '160 泰铢' },
        { label: '周六、周日及公众假期', price: '160 泰铢' },
      ],
      rentalTitle: '装备租赁',
      rentalUnit: '每件每次',
      rentalItems: [{ label: '球鞋与球拍', price: '30 泰铢' }],
    },
    contact: [maps, addressEn, phoneIntl],
  },
} satisfies Record<Lang, unknown>;

/** Path for a page in a language, including the site base. */
export function pathFor(lang: Lang, page: Page): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${lang}/${page ? page + '/' : ''}`;
}

/** URL of a file in public/, including the site base. */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}
