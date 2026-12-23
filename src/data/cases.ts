import type { BilingualText } from './site';
import type { IndustryId } from './catalog-meta';

export interface CaseStudy {
  id: string;
  industry: IndustryId;
  productSlug: string;
  title: BilingualText;
  equipment: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  result: BilingualText;
  metrics: { label: BilingualText; value: string }[];
}

export interface TechnicalGuide {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  keyPoints: { en: string[]; zh: string[] };
  relatedProductSlug: string;
}

export interface ExportFaq {
  question: BilingualText;
  answer: BilingualText;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ehc-power-plant',
    industry: 'power-generation',
    productSlug: 'triaryl-phosphate-ester-ehc',
    title: {
      en: 'Drop-In Phosphate Ester Replacement in Utility Steam Turbine EHC Systems',
      zh: '大型汽轮机 EHC 调速系统磷酸酯抗燃液压油混兑替代验证',
    },
    equipment: {
      en: 'Steam Turbine Electro-Hydraulic Control (EHC) Governor Systems',
      zh: '发电厂汽轮机 EHC 抗燃电液调速系统',
    },
    challenge: {
      en: 'Power utilities historically depended on imported phosphate ester fluids with long lead times and high replacement costs, while strict miscibility and resistivity requirements (DL/T 571-2014) made switching high-risk.',
      zh: '电厂 EHC 调速系统长期依赖进口磷酸酯抗燃油，交期长且采购成本高；系统对油品电阻率、酸值控制及与原在用油的混兑相容性要求极严。',
    },
    solution: {
      en: 'Supplied ZSHE-EHC46 triaryl phosphate ester processed through 10+ vacuum refining stages, verified for drop-in miscibility at any ratio with incumbent imported EHC fluids.',
      zh: '导入经 10 余道真空负压精制工艺生产的 ZSHE-EHC46 三芳基磷酸酯抗燃液压油，实现与原进口品牌任意比例混兑和平滑替换。',
    },
    result: {
      en: 'Validated across 4+ years of continuous power plant service and authoritative power-grid testing, maintaining stable acid value (0.02 mgKOH/g), 567°C auto-ignition safety, and clean servo valves.',
      zh: '通过电力权威机构及终端电厂连续 4 年以上实际运行验证，酸值稳定在 0.02 mgKOH/g、自燃点 567℃，伺服阀长期保持清洁无卡涩。',
    },
    metrics: [
      { label: { en: 'Field Validation', zh: '电厂连续验证' }, value: '4+ Years' },
      { label: { en: 'Auto-Ignition', zh: '自燃点 (ASTM D2155)' }, value: '567°C' },
      { label: { en: 'Acid Value', zh: '典型酸值' }, value: '0.02 mgKOH/g' },
    ],
  },
  {
    id: 'alumina-coal-mill',
    industry: 'mining-cement',
    productSlug: 'synthetic-open-gear-lubricant',
    title: {
      en: 'Solving Girth Gear Scuffing on Heavy-Load Alumina Plant Coal Mills',
      zh: '氧化铝厂磨煤机低速重载开式齿轮齿面擦伤改善方案',
    },
    equipment: {
      en: 'Alumina Plant Coal Grinding Mill — Spray-Lubricated Open Girth Gear',
      zh: '氧化铝企业磨煤机喷射式开式大齿圈',
    },
    challenge: {
      en: 'Low speed, high shock loads, and heavy airborne dust caused tooth surface scuffing, galling, and elevated tooth temperatures even when running an established imported open-gear product.',
      zh: '磨煤机处于低速、重载、强冲击与高粉尘工况，原使用进口品牌开齿油运行后仍出现齿面胶合、擦伤和磨损加剧现象。',
    },
    solution: {
      en: 'After on-site inspection, converted the spray system to ZSHE-OG Synthetic Open Gear Fluid featuring ultra-high viscosity index PAG base stock and extreme-pressure film protection (FZG ≥14).',
      zh: '实地工况调研后切换为纯合成型 ZSHE-OG 开式齿轮润滑油，依托高粘度指数全合成油膜与 FZG ≥14 级极压承载保护齿面。',
    },
    result: {
      en: 'Restored smooth hydrodynamic oil film formation across gear flanks, halted scuffing progression, lowered operating tooth temperatures, and stabilized multi-axis vibration readings.',
      zh: '齿面油膜成型饱满均匀，原有擦伤趋势得到明显遏制，齿面运行温度下降，各向振动数值恢复稳定平滑。',
    },
    metrics: [
      { label: { en: 'FZG Load Stage', zh: 'FZG 划痕承载' }, value: '≥ 14' },
      { label: { en: 'Flash Point', zh: '开口闪点' }, value: '290°C' },
      { label: { en: 'Max Service Temp', zh: '最高耐受温区' }, value: '200°C' },
    ],
  },
  {
    id: 'auto-paint-oven-chain',
    industry: 'metalworking',
    productSlug: 'synthetic-high-temp-chain-oil',
    title: {
      en: 'Eliminating Chain Coking & Jitter in 200°C+ Automotive Paint Baking Ovens',
      zh: '汽车喷涂车间 200℃+ 烘房高温链条结焦抖动治理案例',
    },
    equipment: {
      en: 'Automotive Paint Line Conveyor Chains (200°C+ / 50+ min dwell cycles)',
      zh: '汽车涂装喷涂线高温烘房输送链条（200℃+ 烘烤 50 分钟以上）',
    },
    challenge: {
      en: 'Previous chain oil evaporated rapidly inside 200°C+ baking ovens, leaving hard carbon coking deposits that caused visible chain wear, jerky conveyor vibration, and frequent relubrication stops.',
      zh: '链条需在 200℃ 以上烘房内持续烘烤 50 多分钟，原用油易挥发变干并反复结焦，导致链条明显磨损、运行抖动与频繁补油停机。',
    },
    solution: {
      en: 'Switched to ZSHE-HT200 Synthetic High-Temperature Chain Oil formulated for balanced low evaporation and minimal coking (7.5 mg at 280°C/3h) with strong chain-pin penetration.',
      zh: '换用 ZSHE-HT200 全合成高温链条油，在 280℃/3h 条件下结焦量低至 7.5 mg，兼具强渗透性与低挥发平衡特性。',
    },
    result: {
      en: 'Eliminated dry-running jitter and carbon buildup, significantly extended relubrication intervals, and reduced overall chain maintenance labor and lubricant consumption.',
      zh: '彻底消除链条干磨抖动与顽固结焦，补加周期显著延长，综合油耗与烘房停线维护成本大幅下降。',
    },
    metrics: [
      { label: { en: 'Coking (280°C/3h)', zh: '280℃ 结焦量' }, value: '7.5 mg' },
      { label: { en: 'Flash Point', zh: '开口闪点' }, value: '270°C' },
      { label: { en: 'Wear Scar', zh: '四球磨斑直径' }, value: '≤ 0.43 mm' },
    ],
  },
];

export const TECHNICAL_GUIDES: TechnicalGuide[] = [
  {
    id: 'select-high-temp-chain-oil',
    tag: { en: 'Selection Guide', zh: '选型指南' },
    title: {
      en: 'How to Evaluate High-Temperature Chain Oils Above 200°C',
      zh: '200℃ 以上工况如何科学选型高温链条油',
    },
    summary: {
      en: 'Flash point alone does not prevent oven chain seizure. Engineers must evaluate evaporation loss, soft vs. hard coking residue at 280°C, and pin penetration.',
      zh: '只看闪点容易踩坑——真正决定烘房链条寿命的是高温挥发率、280℃ 残碳软硬形态以及向销轴缝隙的渗透能力。',
    },
    keyPoints: {
      en: [
        'Compare coking residue at actual oven dwell temperatures rather than room-temperature viscosity alone.',
        'Avoid heavy metal or chlorine additives that contaminate automotive paint booths or textile fabrics.',
        'Match viscosity (typically ISO VG 150–260) to automatic drip or spray lubricator pumpability.',
      ],
      zh: [
        '重点核对 250–280℃ 高温结焦量与结焦形态（软质可自清优于硬质积碳）。',
        '喷涂线与纺织定型机务必确认配方不含硅、重金属与氯，防止污染漆面或织物。',
        '结合自动滴油/喷雾系统管路长度匹配 40℃ 粘度与低温流动性。',
      ],
    },
    relatedProductSlug: 'synthetic-high-temp-chain-oil',
  },
  {
    id: 'select-industrial-grease',
    tag: { en: 'Engineering Brief', zh: '技术要点' },
    title: {
      en: 'Matching Grease Thickeners: Lithium Complex vs. Polyurea vs. Calcium Sulfonate vs. PFPE',
      zh: '高温特种润滑脂稠化剂选型：复合锂、聚脲、复合磺酸钙与 PFPE 怎么选？',
    },
    summary: {
      en: 'Choosing the wrong thickener causes water washout, oil bleeding, or bearing hardening. Use this decision checklist when specifying greases for export plants.',
      zh: '稠化剂选错会导致进水乳化、高温分油或轴承硬化失效，四个维度快速锁定最合适的高温特种脂体系。',
    },
    keyPoints: {
      en: [
        'Complex Lithium (NLGI 1–3): versatile workhorse for heavy bearings and hubs up to ~160–180°C.',
        'Polyurea: ashless, shear-stable, ideal for high-speed electric motors and steel sintering machines.',
        'Calcium Sulfonate Complex: inherent EP & extreme water resistance for continuous casters, rolling mills, and marine decks.',
        'PFPE: non-flammable, chemically inert for reactive gases, aggressive solvents, and extreme thermal zones.',
      ],
      zh: [
        '复合锂基脂（NLGI 1–3）：性价比高、通用性强，覆盖多数重载轴承与轮毂工况。',
        '聚脲润滑脂：不含金属皂基、抗氧化与抗剪切优异，主打钢铁烧结机与高速电机轴承。',
        '复合磺酸钙脂：自带极压抗磨与超强抗水冲刷，适合连铸机、轧机、造纸及船舶甲板。',
        '全氟聚醚（PFPE）脂：不燃、耐强酸碱溶剂与超高温，面向极端化学腐蚀与高危工况。',
      ],
    },
    relatedProductSlug: 'pfpe-chemical-resistant-grease',
  },
  {
    id: 'select-compressor-gas-oil',
    tag: { en: 'Reliability Note', zh: '运维参考' },
    title: {
      en: 'Protecting Gas Engines & Compressors Running on Corrosive Biogas, Landfill or Coking Gas',
      zh: '沼气、垃圾填埋气与酸性特殊气源机组的润滑防腐蚀策略',
    },
    summary: {
      en: 'Hydrogen sulfide, siloxanes, and acidic condensates deplete standard compressor and engine oils in weeks. Proper TBN reserve and controlled ash prevent valve deposits.',
      zh: '硫化氢、硅氧烷与酸性冷凝物会让普通油品迅速酸化报废，必须平衡高碱值中和能力与低硫酸盐灰分以防气门积碳。',
    },
    keyPoints: {
      en: [
        'Verify TBN retention (≥7.0–9.0 mgKOH/g for gas engines) to neutralize acidic combustion byproducts.',
        'Control sulfated ash (<0.6–1.0%) to minimize spark-plug fouling and exhaust valve guttering.',
        'Run periodic used-oil analysis (TAN/TBN, wear metals, viscosity) to safely extend drain intervals to 4,000–6,000 hours.',
      ],
      zh: [
        '关注总碱值 TBN 储备（燃气机油典型 ≥7.0–9.0 mgKOH/g），持续中和酸性腐蚀产物。',
        '严格控制硫酸盐灰分（<0.6–1.0%），降低火花塞积碳与气门烧蚀堵塞风险。',
        '配合在用油铁谱与酸碱值检测，可将换油周期稳妥延长至 4,000–6,000 小时。',
      ],
    },
    relatedProductSlug: 'low-ash-gas-engine-oil',
  },
];

export const EXPORT_FAQS: ExportFaq[] = [
  {
    question: {
      en: 'What is your MOQ and do you offer free samples for lab or field testing?',
      zh: '你们的出口起订量（MOQ）是多少？是否支持寄送小样测试？',
    },
    answer: {
      en: 'We welcome 1–5 L/kg evaluation samples for laboratory inspection and trial testing (samples are free for qualified industrial buyers; courier freight can be discussed). Standard commercial trial orders start from 1 pallet or flexible LCL mixed-SKU shipments from Qingdao Port.',
      zh: '支持提供 1–5 L/kg 实验室检测或上机评估小样（符合资质的工业客户可免样品费，运费协商）。正式试单支持 1 托盘起订，也支持多型号拼箱（LCL）从青岛港灵活出货。',
    },
  },
  {
    question: {
      en: 'Which packaging options are available for ocean export?',
      zh: '海运出口支持哪些包装规格？',
    },
    answer: {
      en: 'Liquid lubricants are supplied in 18L / 20L pails, 200L / 208L steel drums (230 kg drums for high-density phosphate ester), and 1000L IBC totes. Greases are available in 15–18 kg pails, 50 kg drums, 180 kg steel drums, and 400g grease cartridges. Custom palletization and export fumigation-free pallets are standard.',
      zh: '液态油品支持 18L/20L 桶、200L/208L 钢桶（高密度磷酸酯为 230kg 专用钢桶）及 1000L IBC 吨桶；润滑脂支持 15–18kg 桶、50kg 桶、180kg 钢桶及便携黄油弹，标配出口免熏蒸托盘与防漏加固。',
    },
  },
  {
    question: {
      en: 'Do you provide English TDS, GHS MSDS, and batch COA for customs clearance?',
      zh: '能否提供英文版 TDS、MSDS 与批次质检报告（COA）用于海运清关？',
    },
    answer: {
      en: 'Yes. Every shipment is accompanied by English Technical Data Sheets (TDS), GHS-compliant 16-section Material Safety Data Sheets (MSDS), batch Certificate of Analysis (COA), and non-hazardous ocean transport appraisal reports where applicable.',
      zh: '可以。每批出口货物均配套提供英文版技术说明书（TDS）、符合 GHS 标准的 16 项安全数据表（MSDS）、批次质检报告（COA），以及海运化工品非危/运输条件鉴定书协助清关。',
    },
  },
  {
    question: {
      en: 'Can you replace an existing European, US, or Japanese lubricant brand or produce OEM private label?',
      zh: '是否支持替代现有欧美/日系进口品牌，或做 OEM 贴牌代工？',
    },
    answer: {
      en: 'Yes. Share the current product name, TDS, or equipment operating parameters (temperature, speed, load, gas type). Our engineers will cross-reference a drop-in grade or optimize a custom formulation, and our Gaomi plant supports full OEM/ODM private-label drum printing and custom packaging.',
      zh: '完全支持。只需提供客户目前使用的进口品牌型号、参数表或设备工况（温度、载荷、转速、介质），我们的技术团队可出具一对一替代匹配方案或微调配方，山东高密厂区提供全套 OEM/ODM 贴牌灌装与定制包装。',
    },
  },
  {
    question: {
      en: 'What is your typical production lead time and nearest export port?',
      zh: '常规生产交期多久？从哪个港口出货最方便？',
    },
    answer: {
      en: 'Standard catalog products typically ship within 5–10 working days; custom formulations or private-label OEM orders take 10–15 working days. Our Gaomi factory sits roughly 70 km from Qingdao Port, allowing fast drayage and weekly sailings to Southeast Asia, Middle East, Africa, Europe, CIS, and the Americas.',
      zh: '常规目录产品通常 5–10 个工作日内出货，OEM 贴牌或定制配方约 10–15 个工作日。工厂位于山东高密，距青岛港仅约 70 公里，拖车短驳快，发往东南亚、中东、非洲、欧洲、独联体及美洲航线密集稳定。',
    },
  },
  {
    question: {
      en: 'What payment terms and Incoterms do you support?',
      zh: '支持哪些贸易条款和付款方式？',
    },
    answer: {
      en: 'We routinely work on EXW, FOB Qingdao, CFR, and CIF destination port terms. Standard settlement is T/T (30% deposit, 70% against copy of B/L), with irrevocable L/C at sight available for large recurring container contracts.',
      zh: '常规支持 EXW、FOB 青岛、CFR 及 CIF 目的港条款；标准结算方式为 T/T（30% 预付，70% 见提单副本付清），长期大额整柜订单亦可协商即期不可撤销信用证（L/C）。',
    },
  },
];
