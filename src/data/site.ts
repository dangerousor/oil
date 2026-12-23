export type Locale = 'en' | 'zh';

export interface BilingualText {
  en: string;
  zh: string;
}

export const SITE = {
  brandShort: 'ZHONGSHENG HANERGY',
  brandCode: 'ZSHE',
  legalName: {
    en: 'ZHONGSHENG HANERGY (SHANDONG) ENERGY TECHNOLOGY CO., LTD.',
    zh: '中圣汉能（山东）能源科技有限公司',
  },
  rdAffiliate: {
    en: 'Qingdao R&D Collaboration · Shandong Gaomi Manufacturing Base',
    zh: '青岛研发协同 · 山东高密制造基地',
  },
  domain: 'https://www.zshanergy-lube.com',
  // Replace with your production custom-domain export email & sales WhatsApp before launch
  contact: {
    email: 'export@zshanergy-lube.com',
    phoneDisplay: '+86 150 5227 6999',
    mobileDisplay: '+86 150 5227 6999',
    whatsappNumber: '8615052276999', // digits only with country code, no '+'
    contactPerson: {
      en: 'Mr. Wang (Export & Technical Director)',
      zh: '王总（外贸与技术负责人）',
    },
    address: {
      en: '100m East of the Intersection of Zean Ave & Yian Ave, Xiazhuang Town, Gaomi, Weifang, Shandong, China',
      zh: '中国山东省潍坊市高密市夏庄镇泽安大道与夷安大道交叉口往东100米',
    },
    portAdvantage: {
      en: 'Adjacent to Qingdao Port (~70 km) — Direct FCL / LCL Ocean Export',
      zh: '紧邻青岛港（约 70 公里）— 整柜 / 拼箱直发海运出口',
    },
    workingHours: {
      en: 'Mon–Sat, 08:30–18:00 (GMT+8) · Fast 24h Technical Response',
      zh: '周一至周六 08:30–18:00 (GMT+8) · 24 小时快速技术响应',
    },
  },
  // Optional serverless form endpoint (e.g. Web3Forms or Formspree).
  // Leave empty to automatically route inquiries via prefilled Email + WhatsApp confirmation.
  formEndpoint: '',
  // Optional factory tour video URL (YouTube embed/watch URL or self-hosted .mp4).
  // When empty, displays an editorial Factory Tour preview card with direct tour/video request CTA.
  media: {
    factoryVideoUrl: '',
    factoryVideoDuration: '01:15',
    brochurePdfUrl: '', // Drop in public/docs/zhongsheng-hanergy-catalog-en.pdf when ready
    iso9001Image: '',
    iso14001Image: '',
  },
  metrics: [
    {
      value: '20,000+ m²',
      label: {
        en: 'Owned Blending & Grease Plant',
        zh: '自有润滑油/脂生产基地',
      },
      detail: {
        en: 'Gaomi, Shandong · ~70 km to Qingdao Port',
        zh: '山东高密 · 距青岛港约 70 公里',
      },
    },
    {
      value: '50+ Years',
      label: {
        en: 'Nano-Additive R&D Heritage',
        zh: '高校产学研技术积累',
      },
      detail: {
        en: 'Joint research with Ocean University of China',
        zh: '与中国海洋大学材料与工程研究院深度合作',
      },
    },
    {
      value: 'ISO 9001 & 14001',
      label: {
        en: 'Certified Quality & Environment',
        zh: '质量与环境双体系认证',
      },
      detail: {
        en: 'Batch QC testing, COA & export MSDS support',
        zh: '每批次实验室质检，配套 COA 与出口 MSDS',
      },
    },
    {
      value: '50+ Formulations',
      label: {
        en: 'Specialty & OEM/ODM Production',
        zh: '50+ 在产配方与定制能力',
      },
      detail: {
        en: '18L / 20L / 200L Drums & 1000L IBC · Free Lab Samples',
        zh: '18L / 20L / 200L 钢桶及 1000L IBC · 支持小样测试',
      },
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    if (clean === '/zh' || clean === '/zh/') return '/';
    return clean.replace(/^\/zh(?=\/|$)/, '') || '/';
  }
  if (clean === '/zh' || clean.startsWith('/zh/')) return clean;
  return clean === '/' ? '/zh/' : `/zh${clean}`;
}
