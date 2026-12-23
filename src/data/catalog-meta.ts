import type { BilingualText } from './site';

export type CategoryId =
  | 'fire-resistant-power'
  | 'industrial-gear'
  | 'specialty-grease'
  | 'high-temp-chain'
  | 'engine-compressor-marine'
  | 'hydraulic-mining'
  | 'metalworking-release';

export type IndustryId =
  | 'power-generation'
  | 'mining-cement'
  | 'wind-energy'
  | 'steel-metallurgy'
  | 'metalworking'
  | 'marine-heavy-machinery';

export interface ProductSpecRow {
  property: BilingualText;
  method: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  sku: string;
  category: CategoryId;
  industries: IndustryId[];
  featured?: boolean;
  name: BilingualText;
  shortTitle: BilingualText;
  tagline: BilingualText;
  summary: BilingualText;
  gradeBadges: string[];
  tempRange: string;
  standards: string[];
  packaging: string[];
  containerStyle: 'drum-200' | 'drum-230' | 'pail-grease' | 'ibc-fluid' | 'pail-20';
  benefits: {
    en: string[];
    zh: string[];
  };
  applications: {
    en: string[];
    zh: string[];
  };
  specs: ProductSpecRow[];
  hasTds: boolean;
  image?: string;
  videoUrl?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  code: string;
  name: BilingualText;
  shortName: BilingualText;
  description: BilingualText;
}

export interface IndustryMeta {
  id: IndustryId;
  name: BilingualText;
  painPoint: BilingualText;
  recommendedSeries: BilingualText;
  tempOrLoadTag: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'fire-resistant-power',
    code: 'FR',
    name: { en: 'Fire-Resistant & Power Fluids', zh: '抗燃液压油与电力用油' },
    shortName: { en: 'Fire-Resistant & Power', zh: '抗燃与电力用油' },
    description: {
      en: 'Phosphate ester EHC fluids, synthetic ester HFDU, water-glycol HFC, and oxidation-resistant turbine oils.',
      zh: '汽轮机 EHC 磷酸酯抗燃液压油、全合酯 HFDU、水乙二醇 HFC 及长寿命工业汽轮机油。',
    },
  },
  {
    id: 'industrial-gear',
    code: 'GR',
    name: { en: 'Open & Enclosed Gear Lubricants', zh: '开式与闭式工业齿轮油/脂' },
    shortName: { en: 'Industrial Gear', zh: '工业齿轮油/脂' },
    description: {
      en: 'Heavy-load synthetic open gear fluids & greases for ball mills, rotary kilns, enclosed gearboxes, and wind turbines.',
      zh: '适用于球磨机、回转窑、电厂磨煤机、闭式重负荷齿轮箱及风电变桨系统的全合成齿轮油与润滑脂。',
    },
  },
  {
    id: 'specialty-grease',
    code: 'SG',
    name: { en: 'High-Temperature & Specialty Greases', zh: '高温与特种工业润滑脂' },
    shortName: { en: 'Specialty Greases', zh: '特种高温润滑脂' },
    description: {
      en: 'PFPE chemical-resistant, polyurea sintering, calcium sulfonate waterproof, and complex lithium EP greases.',
      zh: '全氟聚醚（PFPE）耐化学腐蚀脂、耐高温聚脲脂、复合磺酸钙防水脂及高温复合锂基极压脂。',
    },
  },
  {
    id: 'high-temp-chain',
    code: 'HT',
    name: { en: 'High-Temperature Chain Oils & Pastes', zh: '高温链条油与防卡剂' },
    shortName: { en: 'High-Temp Chain', zh: '高温链条与防卡' },
    description: {
      en: 'Low-volatility, low-coking synthetic chain oils for 200°C+ ovens and nano-solid anti-seize compounds.',
      zh: '适用于 200℃ 以上烘房、岩棉固化炉与喷涂线的低挥发少结焦链条油及纳米固体高温防卡剂。',
    },
  },
  {
    id: 'engine-compressor-marine',
    code: 'EC',
    name: { en: 'Gas Engine, Compressor & Marine Oils', zh: '燃气机油、压缩机油与船用油' },
    shortName: { en: 'Engine & Compressor', zh: '燃气/空压/船用油' },
    description: {
      en: 'Low-ash biogas/landfill gas engine oils, corrosive-gas & 6,000h air compressor oils, marine cylinder & vacuum pump oils.',
      zh: '沼气/瓦斯气低灰分内燃机油、特殊气源与长寿命空压机油、船用气缸油及低饱和蒸汽压真空泵油。',
    },
  },
  {
    id: 'hydraulic-mining',
    code: 'HM',
    name: { en: 'Hydraulic & Mining Fluids', zh: '通用液压与矿山流体' },
    shortName: { en: 'Hydraulic & Mining', zh: '液压与矿山流体' },
    description: {
      en: 'High-pressure anti-wear & low-pour hydraulic oils alongside HFAS concentrated hydraulic support fluids for coal mining.',
      zh: '高压抗磨与低凝液压油，以及煤矿液压支架用水溶性 HFAS 浓缩液。',
    },
  },
  {
    id: 'metalworking-release',
    code: 'MW',
    name: { en: 'Metalworking Fluids & Release Agents', zh: '金属加工液与工业脱模剂' },
    shortName: { en: 'Metalworking & Release', zh: '金属加工与脱模剂' },
    description: {
      en: 'Full-synthetic CNC cutting fluids, stamping & cold-heading oils, tire mold release agents, and dewatering rust preventives.',
      zh: '全合成 CNC 切削液、冲压冷镦成型油、轮胎硫化脱模剂及工业防锈油。',
    },
  },
];

export const INDUSTRIES: IndustryMeta[] = [
  {
    id: 'power-generation',
    name: { en: 'Power Generation & Gas Turbines', zh: '电力能源与燃气发电' },
    painPoint: {
      en: 'High fire risk in EHC governors, acid corrosion from biogas/landfill gas, and thermal oxidation in steam turbines.',
      zh: '汽轮机 EHC 调速系统抗燃安全、沼气/焦化气酸性腐蚀与透平机组长期高温氧化难题。',
    },
    recommendedSeries: {
      en: 'Phosphate Ester EHC · Turbine Oil · Low-Ash Gas Engine Oil',
      zh: '磷酸酯抗燃油 · 工业汽轮机油 · 低灰分燃气机油',
    },
    tempOrLoadTag: 'Auto-Ignition 567°C',
  },
  {
    id: 'mining-cement',
    name: { en: 'Mining, Cement & Coal Processing', zh: '矿山、水泥与煤炭开采' },
    painPoint: {
      en: 'Shock loads, abrasive dust on ball mill girth gears, and water emulsion stability in underground hydraulic roof supports.',
      zh: '球磨机与回转窑低速重载冲击粉尘磨损，以及井下液压支架高稳定性水基传动液需求。',
    },
    recommendedSeries: {
      en: 'Synthetic Open Gear · HFAS Mining Concentrate · EP Greases',
      zh: '全合成开式齿轮油/脂 · 煤矿支架浓缩液 · 极压润滑脂',
    },
    tempOrLoadTag: 'FZG Stage ≥ 14',
  },
  {
    id: 'wind-energy',
    name: { en: 'Wind Power & Renewables', zh: '风电与新能源装备' },
    painPoint: {
      en: 'Sub-zero cold start pumpability, pitch bearing fretting corrosion, and multi-year maintenance intervals offshore & onshore.',
      zh: '高寒低温泵送启动、变桨与主轴轴承微动磨损腐蚀及长周期免维护挑战。',
    },
    recommendedSeries: {
      en: 'Wind Pitch Open Gear Grease · Synthetic Enclosed Gear Oil',
      zh: '风电变桨开齿润滑脂 · 全合成闭式齿轮油',
    },
    tempOrLoadTag: '-40°C Cold Flow',
  },
  {
    id: 'steel-metallurgy',
    name: { en: 'Steel, Aluminum & Continuous Casting', zh: '钢铁、氧化铝与连铸冶金' },
    painPoint: {
      en: 'Radiant heat, heavy water spray washout on caster bearings, and fire hazards near molten metal hydraulic lines.',
      zh: '高温热辐射、连铸轧机高压冷却水冲刷，以及高温熔融区液压系统的抗燃防护。',
    },
    recommendedSeries: {
      en: 'Calcium Sulfonate & Polyurea Grease · HFDU / HFC Fluids',
      zh: '复合磺酸钙/聚脲高温脂 · 全合酯/水乙二醇抗燃液',
    },
    tempOrLoadTag: '220°C+ Continuous',
  },
  {
    id: 'metalworking',
    name: { en: 'Automotive, Textile & Precision Manufacturing', zh: '汽车涂装、建材纺织与精密加工' },
    painPoint: {
      en: 'Chain oil evaporation & carbon coking inside 200°C curing ovens, tool wear in CNC machining, and rubber/tire mold buildup.',
      zh: '200℃ 烘房链条挥发结焦卡滞、高负荷切削刀具磨损与轮胎硫化模具积垢。',
    },
    recommendedSeries: {
      en: '230°C Synthetic Chain Oil · Cutting Fluids · Mold Release Agents',
      zh: '230℃ 合成高温链条油 · 切削/冲压成型油 · 工业脱模剂',
    },
    tempOrLoadTag: '7.5 mg Coking @280°C',
  },
  {
    id: 'marine-heavy-machinery',
    name: { en: 'Marine Vessels & Heavy Machinery', zh: '远洋船舶与工程重机' },
    painPoint: {
      en: 'High-sulfur marine cylinder liner wear, salt-mist corrosion, and continuous high-pressure excavator/press hydraulics.',
      zh: '船用发动机气缸套磨损与盐雾腐蚀，以及挖掘机/注塑机连续高压液压稳定运行。',
    },
    recommendedSeries: {
      en: 'Marine Cylinder Oil · High-Pressure Hydraulic Oil · Rust Preventive',
      zh: '船用气缸油 · 高压抗磨液压油 · 脱水防锈油',
    },
    tempOrLoadTag: 'ISO VG 32–68 / SAE 40–50',
  },
];
