import type { ProductItem } from './catalog-meta';

export const SPECIALTY_PRODUCTS: ProductItem[] = [
  // Category 1: Fire-Resistant & Power Fluids (4)
  {
    slug: 'triaryl-phosphate-ester-ehc',
    image: '/images/products/triaryl-phosphate-ester-ehc.webp',
    sku: 'ZSHE-EHC46',
    category: 'fire-resistant-power',
    industries: ['power-generation'],
    featured: true,
    name: {
      en: 'Triaryl Phosphate Ester Fire-Resistant Hydraulic Fluid (EHC)',
      zh: '三芳基磷酸酯抗燃液压油（EHC 调速系统专用）',
    },
    shortTitle: {
      en: 'Phosphate Ester EHC Fluid',
      zh: '磷酸酯 EHC 抗燃液压油',
    },
    tagline: {
      en: 'ISO 12922 HFDR / DL/T 571-2014 · Drop-in miscible replacement for steam turbine EHC governors',
      zh: '符合 DL/T 571-2014 / HFDR 标准 · 可与主流进口 EHC 抗燃油任意比例混兑替代',
    },
    summary: {
      en: 'Refined through 10+ vacuum distillation stages from high-purity triaryl phosphate ester base stock, engineered for electro-hydraulic control (EHC) systems on steam and gas turbines. Validated over 4+ years in utility power plants with 567°C auto-ignition safety and ultra-low acid value.',
      zh: '采用高纯度三芳基磷酸酯基础油经 10 余道真空负压精制而成，专为汽轮机与燃机 EHC 电液调速系统设计。历经电力权威机构及终端电厂 4 年以上运行验证，自燃点高达 567℃，酸值低至 0.02 mgKOH/g，可直接与进口品牌混兑替换。',
    },
    gradeBadges: ['ISO VG 46', 'HFDR', 'Auto-Ignition 567°C'],
    tempRange: '-20°C to 160°C',
    standards: ['DL/T 571-2014', 'ISO 12922 HFDR', 'ASTM D2155'],
    packaging: ['230 kg Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-230',
    benefits: {
      en: [
        'Drop-in miscible at any ratio with established imported phosphate ester EHC fluids.',
        '567°C auto-ignition temperature and 249°C open flash point provide critical fire protection near high-pressure steam lines.',
        'High volume resistivity (1.2×10¹⁰ Ω·cm) and 0.02 mgKOH/g acid value protect precision servo valves from electro-kinetic erosion.',
        'Free from heavy metals and excessive chlorinated impurities; strong air release and anti-foam stability.',
      ],
      zh: [
        '可与现有主流进口磷酸酯抗燃油任意比例混兑使用，平滑切换无风险。',
        '自燃点 567℃、开口闪点 249℃，显著提升高温高压汽轮机管路抗燃安全等级。',
        '体积电阻率达 1.2×10¹⁰ Ω·cm、酸值低至 0.02 mgKOH/g，有效保护精密伺服阀防电化学腐蚀。',
        '不含重金属等有害元素，兼具优异抗泡性、空气释放性与长期氧化安定性。',
      ],
    },
    applications: {
      en: [
        'Utility thermal and gas-turbine EHC electro-hydraulic governor systems',
        'High-pressure hydraulic actuators operating adjacent to molten metal or superheated steam',
        'Drop-in top-up or full system conversion from imported HFDR fluids',
      ],
      zh: [
        '火电与燃气轮机发电厂 EHC 高压抗燃电液调速系统',
        '紧邻高温蒸汽管路或熔融金属区的高压抗燃液压控制单元',
        '进口 HFDR 磷酸酯抗燃油的补加混兑或整机国产化替代',
      ],
    },
    specs: [
      { property: { en: 'Kinematic Viscosity @ 40°C', zh: '运动粘度 (40℃)' }, method: 'GB/T 265 / ASTM D445', value: '46 mm²/s' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'GB/T 3536 / ASTM D92', value: '249°C' },
      { property: { en: 'Auto-Ignition Temperature', zh: '自燃点' }, method: 'ASTM D2155', value: '567°C' },
      { property: { en: 'Acid Value', zh: '酸值' }, method: 'GB/T 264', value: '0.02 mgKOH/g' },
      { property: { en: 'Volume Resistivity @ 20°C', zh: '体积电阻率 (20℃)' }, method: 'DL/T 421', value: '1.2 × 10¹⁰ Ω·cm' },
      { property: { en: 'Chlorine Content', zh: '氯含量' }, method: 'DL/T 433', value: '33 mg/kg' },
      { property: { en: 'Density @ 20°C', zh: '密度 (20℃)' }, method: 'GB/T 1884', value: '1.15 g/cm³' },
    ],
    hasTds: true,
  },
  {
    slug: 'synthetic-ester-hfdu-fluid',
    image: '/images/products/synthetic-ester-hfdu-fluid.webp',
    sku: 'ZSHE-HFDU46',
    category: 'fire-resistant-power',
    industries: ['steel-metallurgy', 'power-generation'],
    name: {
      en: 'Synthetic Polyol Ester Fire-Resistant Hydraulic Fluid (HFDU)',
      zh: '全合成酯抗燃液压油（HFDU 宽温域难燃型）',
    },
    shortTitle: {
      en: 'Synthetic Ester HFDU',
      zh: '全合酯抗燃液压油',
    },
    tagline: {
      en: 'ISO 12922 HFDU · Water-free fire-resistant hydraulic oil for steel mills, casters & foundries',
      zh: 'ISO 12922 HFDU 无水难燃液压油 · 专为连铸机、热轧线与高温冶金液压站设计',
    },
    summary: {
      en: 'Formulated from thermally stable synthetic polyol esters with ashless anti-wear and antioxidant chemistry. Delivers mineral-oil-level pump protection with >300°C flash point and broad operating temperature stability without water evaporation issues.',
      zh: '以高热稳定性合成多元醇酯为基础油，复配无灰抗磨与抗氧化体系。不含水分、闪点高于 300℃，在高温热辐射与高压液压泵工况下兼具出色润滑性、防腐性与阻燃安全。',
    },
    gradeBadges: ['ISO VG 46 / 68', 'HFDU', 'Flash >300°C'],
    tempRange: '-25°C to 150°C',
    standards: ['ISO 12922 HFDU', 'FM Approved Grade Class'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'Water-free synthetic ester chemistry eliminates steam lock, pump cavitation, and frequent water-content maintenance.',
        'High viscosity index maintains protective film across wide ambient and radiant-heat operating swings.',
        'High flash point (>300°C) and fire point reduce ignition risks in continuous casting and ladle furnaces.',
        'Readily biodegradable ester base stock with strong seal and paint compatibility.',
      ],
      zh: [
        '无水全合成酯配方，避免水基液蒸发损耗与高压泵气蚀问题，维护更省心。',
        '高粘度指数，宽温域下保持稳定油膜厚度与出色抗磨保护。',
        '高闪点（>300℃）与高燃点，显著降低连铸、热轧及熔炉液压管路爆裂起火风险。',
        '生物降解性佳，对常见密封件与系统元件相容性良好。',
      ],
    },
    applications: {
      en: [
        'Continuous casting machines, hot strip rolling mills, and electric arc furnaces',
        'High-pressure die-casting and forging presses near open flames',
        'Steel mill blast furnace top-charging hydraulics',
      ],
      zh: [
        '钢铁厂连铸机、热连轧机及电弧炉高温液压系统',
        '临近明火或高温热源的压铸机、锻压机液压站',
        '高炉炉顶液压及冶金重型执行机构',
      ],
    },
    specs: [
      { property: { en: 'ISO Viscosity Grades', zh: '可选粘度等级' }, method: 'ISO 3448', value: 'ISO VG 46 / 68' },
      { property: { en: 'Viscosity Index', zh: '粘度指数' }, method: 'ASTM D2270', value: '≥ 180' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '> 300°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'ASTM D97', value: '≤ -30°C' },
      { property: { en: 'Acid Value', zh: '酸值' }, method: 'ASTM D664', value: '≤ 1.0 mgKOH/g' },
    ],
    hasTds: true,
  },
  {
    slug: 'water-glycol-hfc-fluid',
    image: '/images/products/water-glycol-hfc-fluid.webp',
    sku: 'ZSHE-HFC46',
    category: 'fire-resistant-power',
    industries: ['steel-metallurgy', 'metalworking'],
    name: {
      en: 'Water-Glycol Fire-Resistant Hydraulic Fluid (HFC)',
      zh: '水乙二醇阻燃抗燃液压油（HFC 热轧压铸型）',
    },
    shortTitle: {
      en: 'Water-Glycol HFC Fluid',
      zh: '水乙二醇抗燃液压油',
    },
    tagline: {
      en: 'ISO 12922 HFC · Cost-effective flame-snuffing hydraulic fluid for die-casting & hot rolling',
      zh: 'ISO 12922 HFC 级阻燃液压液 · 压铸、热轧及明火邻近设备的高性价比抗燃方案',
    },
    summary: {
      en: 'A 40%+ water-content glycol solution fortified with polymeric thickeners, vapor-phase corrosion inhibitors, and anti-wear agents. Engineered for high-risk hot-metal hydraulics requiring immediate steam-blanket fire suppression and reliable low-temperature fluidity.',
      zh: '采用 40% 以上水含量配伍高稳定聚醚增稠剂、液/气相防锈剂与抗磨体系，遇明火瞬间汽化阻燃，低温流动性优异，广泛用于压铸机与冶金高温热轧抗燃液压系统。',
    },
    gradeBadges: ['ISO VG 46', 'HFC', 'Low-Temp Flow'],
    tempRange: '-35°C to 65°C',
    standards: ['ISO 12922 HFC', 'SH/T 0359'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'ibc-fluid',
    benefits: {
      en: [
        'Instant steam-blanket flame suppression prevents spray ignition upon hose rupture near molten metal.',
        'Liquid- and vapor-phase corrosion inhibition protects steel tanks, valves, and copper alloys.',
        'Low pour point down to -40°C supports cold-climate outdoor mill startup.',
        'Shear-stable polymer thickener preserves viscosity under continuous vane and piston pump pressures.',
      ],
      zh: [
        '遇高温熔融金属或明火产生水蒸气窒息阻燃，从源头杜绝高压喷射起火。',
        '兼具液相与气相双效防锈，保护油箱顶部、阀块及铜钢部件不锈蚀。',
        '凝点低至 -40℃，低温环境下仍具良好流动性与泵送性。',
        '剪切稳定性优异，连续高压柱塞泵/叶片泵工况下粘度保持稳定。',
      ],
    },
    applications: {
      en: [
        'Aluminum and zinc high-pressure die-casting machines',
        'Hot rolling mills, furnace doors, and coke-oven hydraulic drives',
        'Foundry molding lines operating near open ignition sources',
      ],
      zh: [
        '铝镁锌合金高压压铸机液压系统',
        '钢铁热轧线、加热炉炉门与焦炉推焦液压驱动',
        '铸造厂明火及高温浇注区域液压设备',
      ],
    },
    specs: [
      { property: { en: 'Kinematic Viscosity @ 40°C', zh: '运动粘度 (40℃)' }, method: 'ASTM D445', value: '41.4–50.6 mm²/s' },
      { property: { en: 'Water Content', zh: '含水量' }, method: 'ASTM D95', value: '38–45 %' },
      { property: { en: 'pH Value', zh: 'pH 值' }, method: 'ASTM D1287', value: '9.0–10.0' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'ASTM D97', value: '≤ -40°C' },
      { property: { en: 'Reserve Alkalinity', zh: '储备碱度' }, method: 'ASTM D1121', value: '≥ 100 mL' },
    ],
    hasTds: true,
  },
  {
    slug: 'industrial-turbine-oil',
    image: '/images/products/industrial-turbine-oil.webp',
    sku: 'ZSHE-TB32/46',
    category: 'fire-resistant-power',
    industries: ['power-generation'],
    name: {
      en: 'Long-Life Industrial Steam & Gas Turbine Oil (L-TSA / L-TGA)',
      zh: '长寿命工业汽轮机油（L-TSA / L-TGA 透平油）',
    },
    shortTitle: {
      en: 'Industrial Turbine Oil',
      zh: '工业汽轮机油',
    },
    tagline: {
      en: 'ISO VG 32 / 46 · Rapid demulsibility & oxidation stability · Proven domestic category bestseller',
      zh: 'ISO VG 32 / 46 · 优异抗乳化与长效抗氧化 · 1688 汽轮机油类目热销实力款',
    },
    summary: {
      en: 'Blended from deeply hydrotreated Group II+/III base oils with ashless antioxidant, anti-rust, and fast water-separation additives. Built for steam turbines, gas turbines, and large centrifugal compressors requiring rapid air release and varnish-free bearing protection.',
      zh: '采用深度加氢精制高纯基础油复配无灰抗氧、防锈及破乳化添加剂精制而成，具备极快油水分离与空气释放性能，有效抑制油泥漆膜生成，守护大型汽轮机与燃气轮机轴承长周期稳定运行。',
    },
    gradeBadges: ['ISO VG 32 / 46', 'DIN 51515-1/2', 'RPVOT Long-Life'],
    tempRange: '-10°C to 120°C',
    standards: ['ISO 8068', 'DIN 51515 Part 1 & 2', 'GB 11120 L-TSA/L-TGA'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'Superior oxidation resistance prevents bearing sludge and servo-valve varnish over extended service intervals.',
        'Rapid demulsibility separates steam condensate quickly to preserve bearing film integrity.',
        'Fast air release and low foaming ensure responsive hydraulic governor control.',
        'Proven domestic supply stability across industrial cogeneration and utility power plants.',
      ],
      zh: [
        '出色的高温氧化安定性，大幅减少轴承漆膜与油泥沉积，延长换油周期。',
        '快速抗乳化分水能力，迅速脱除蒸汽冷凝水，防止轴承锈蚀磨损。',
        '空气释放快、泡沫倾向低，保障调速器液压响应精准无迟滞。',
        '已服务众多工业自备电厂与能源客户，批次品控稳定、交货迅速。',
      ],
    },
    applications: {
      en: [
        'Steam turbines, combined-cycle gas turbines, and hydro-turbine bearing circulation systems',
        'High-speed centrifugal compressors and turbo-blowers',
        'Industrial cogeneration and waste-heat power generation units',
      ],
      zh: [
        '汽轮机、燃气轮机与水轮发电机组主轴承循环润滑系统',
        '大型高速离心压缩机与透平鼓风机',
        '余热发电与工业热电联产机组',
      ],
    },
    specs: [
      { property: { en: 'ISO Viscosity Grades', zh: '粘度等级' }, method: 'ISO 3448', value: 'ISO VG 32 / 46' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '≥ 210°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'ASTM D97', value: '≤ -12°C' },
      { property: { en: 'Demulsibility (40-37-3 @54°C)', zh: '抗乳化性 (54℃)' }, method: 'ASTM D1401', value: '≤ 15 min' },
      { property: { en: 'Air Release @ 50°C', zh: '空气释放值 (50℃)' }, method: 'ASTM D3427', value: '≤ 4 min' },
    ],
    hasTds: true,
  },

  // Category 2: Open & Enclosed Gear Lubricants (3)
  {
    slug: 'synthetic-open-gear-lubricant',
    image: '/images/products/synthetic-open-gear-lubricant.webp',
    sku: 'ZSHE-OG6000/18000',
    category: 'industrial-gear',
    industries: ['mining-cement', 'power-generation', 'steel-metallurgy'],
    featured: true,
    name: {
      en: 'Heavy-Duty Synthetic Open Gear Fluid & Semi-Fluid Grease',
      zh: '重载全合成开式齿轮润滑油 / 半流体润滑脂系列',
    },
    shortTitle: {
      en: 'Synthetic Open Gear Series',
      zh: '全合成开式齿轮油/脂',
    },
    tagline: {
      en: '6,000–18,000 cSt @40°C · FZG ≥14 · Pure PAG synthetic & solid-fortified series for ball mills & kilns',
      zh: '40℃ 粘度 6,000–18,000 mm²/s · FZG ≥14 级 · 球磨机、回转窑与电厂磨煤机专用',
    },
    summary: {
      en: 'Engineered in two architectures — pure PAG synthetic operational fluids (6,000 / 12,000 / 18,000 mm²/s) and ultra-fine solid-lubricant semi-fluid greases (NLGI 000–0). Built to stop scuffing and lower tooth temperatures under shock loads, dust, and spray or bath lubrication.',
      zh: '涵盖纯合成 PAG 油型（6000 / 12000 / 18000 mm²/s）与超细固体润滑剂半流体脂型（NLGI 000–0）两大体系。专为低速重载、强冲击、高粉尘工况的大齿圈打造，兼具喷射泵送性、极压抗磨性与低能耗优势。',
    },
    gradeBadges: ['6,000–18,000 cSt', 'FZG ≥14', 'PB 1300 N / PD 7700 N'],
    tempRange: '0°C to 200°C',
    standards: ['DIN ISO 14635-3', 'AGMA 9005-F16 Open Gear', 'GB/T 3142'],
    packaging: ['50 kg Drum', '180 kg Steel Drum', '200 kg Steel Drum'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'FZG scuffing load stage ≥14 (DIN ISO 14635-3) and PD weld load up to 7,700 N stop tooth pitting and galling.',
        'Ultra-high viscosity index PAG option maintains thick EHL film up to 200°C while reducing lubricant consumption.',
        'Pumpable below 10°C in automatic intermittent spray systems without clogging nozzles.',
        'Free from bitumen, solvents, heavy metals, and chlorine for safer plant housekeeping and disposal.',
      ],
      zh: [
        'FZG 划痕承载 ≥14 级（DIN ISO 14635-3），四球烧结负荷 PD 达 7700 N，有效抑制齿面点蚀与胶合。',
        '高粘度指数全合成 PAG 油膜厚实，最高耐温达 200℃ 并显著降低喷射油耗。',
        '低温下喷射泵送顺畅不堵喷嘴，兼顾油池浸浴与自动喷雾系统。',
        '不含沥青、挥发性溶剂、重金属及氯，环保清洁、易检查齿面状态。',
      ],
    },
    applications: {
      en: [
        'Mining ball mills, SAG mills, and alumina/power-plant coal grinding mills',
        'Cement rotary kilns, dryers, and ore-processing girth gear drives',
        'Heavy-duty draglines, shovels, and sugar-mill open gears',
      ],
      zh: [
        '矿山大型球磨机、半自磨机及氧化铝/电厂高温磨煤机大齿圈',
        '水泥行业回转窑、烘干机开式传动齿轮',
        '重型矿山挖掘机械与冶金重载开式齿轮传动',
      ],
    },
    specs: [
      { property: { en: 'Base Oil Viscosity @ 40°C (Fluid Series)', zh: '基础油粘度 (40℃, 油型系列)' }, method: 'GB/T 265', value: '6,000 / 12,000 / 18,000 mm²/s' },
      { property: { en: 'Base Oil Viscosity @ 100°C (18000 Grade)', zh: '基础油粘度 (100℃, 18000型)' }, method: 'GB/T 265', value: '2,600 mm²/s' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'GB/T 3536', value: '285–290°C' },
      { property: { en: 'FZG Scuffing Load Stage', zh: 'FZG 划痕承载级别' }, method: 'DIN ISO 14635-3', value: '≥ 14' },
      { property: { en: 'Four-Ball PB / PD Load (12000 Grade)', zh: '四球极压 PB / PD 负荷' }, method: 'GB/T 3142', value: '1,300 N / 7,700 N' },
      { property: { en: 'Four-Ball Wear Scar', zh: '四球磨斑直径' }, method: 'SH/T 0189', value: '≤ 0.47–0.55 mm' },
      { property: { en: 'Semi-Fluid Grease Grades / Dropping Point', zh: '脂型 NLGI 等级 / 滴点' }, method: 'GB/T 4949', value: 'NLGI 000–0 / > 160–180°C' },
    ],
    hasTds: true,
  },
  {
    slug: 'synthetic-enclosed-gear-oil',
    image: '/images/products/synthetic-enclosed-gear-oil.webp',
    sku: 'ZSHE-CKD-SYN',
    category: 'industrial-gear',
    industries: ['mining-cement', 'steel-metallurgy', 'wind-energy'],
    name: {
      en: 'Full-Synthetic Heavy-Duty Enclosed Industrial Gear Oil',
      zh: '长效耐磨全合成闭式工业齿轮油（ISO VG 150–680）',
    },
    shortTitle: {
      en: 'Synthetic Enclosed Gear Oil',
      zh: '全合成闭式齿轮油',
    },
    tagline: {
      en: 'ISO VG 150 / 220 / 320 / 460 / 680 · Low carbon deposits, micropitting protection & extended drain',
      zh: 'ISO VG 150–680 全谱系 · 高承载抗微点蚀、低积碳长寿命闭式齿轮箱专用',
    },
    summary: {
      en: 'Synthetic PAO-based industrial enclosed gear oil designed for severe-duty helical, bevel, planetary, and worm gearboxes. Minimizes thermal sludge, protects against micropitting under shock loads, and extends oil change intervals up to 3× over mineral CKD oils.',
      zh: '采用全合成 PAO 基础油及抗微点蚀极压添加剂，面向高载荷斜齿轮、伞齿轮、行星减速机与重载闭式齿轮箱。高温不结焦积碳、低温启动阻力小，换油周期较常规矿物齿轮油大幅延长。',
    },
    gradeBadges: ['ISO VG 150–680', 'DIN 51517-3 CLP', 'Low Carbon'],
    tempRange: '-35°C to 150°C',
    standards: ['DIN 51517 Part 3 (CLP-HC)', 'ISO 12925-1 CKC/CKD/CKS', 'AGMA 9005-F16'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'Low traction coefficient lowers bulk gearbox operating temperatures and cuts drive power losses.',
        'High micropitting resistance preserves hardened gear teeth under heavy torque reversals.',
        'Outstanding thermal-oxidative stability suppresses sludge and varnish at sustained 100°C+ sump temps.',
        'Mineral CKD universal series also available for cost-sensitive standard enclosed gearboxes.',
      ],
      zh: [
        '低牵引系数有效降低齿轮箱油池温升并减少传动能耗。',
        '优异的抗微点蚀与极压承载能力，保护硬齿面减速机抵抗冲击载荷。',
        '卓越热氧化安定性，长期高温运转几乎无积碳油泥生成。',
        '同时供应高性价比矿物型闭式工业齿轮油，满足全梯度采购需求。',
      ],
    },
    applications: {
      en: [
        'Heavy-duty planetary, helical, and bevel reducers in steel, cement, mining, and port cranes',
        'Wind turbine main gearboxes (VG 320 synthetic grade)',
        'High-temperature paper-mill, rubber-mixer, and plastics extruder gearboxes',
      ],
      zh: [
        '钢铁、水泥、矿山与港口起重机械重载行星/斜齿轮减速机',
        '风力发电机组主齿轮箱（VG 320 全合成专用型）',
        '造纸烘缸、橡胶密炼机及挤出机高温闭式齿轮箱',
      ],
    },
    specs: [
      { property: { en: 'ISO Viscosity Grades', zh: '可选粘度等级' }, method: 'ISO 3448', value: 'ISO VG 150 / 220 / 320 / 460 / 680' },
      { property: { en: 'Viscosity Index', zh: '粘度指数' }, method: 'ASTM D2270', value: '≥ 145' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '≥ 230°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'ASTM D97', value: '≤ -35°C' },
      { property: { en: 'FZG Load Stage (A/8.3/90)', zh: 'FZG 承载级别' }, method: 'DIN ISO 14635-1', value: '≥ 12' },
    ],
    hasTds: true,
  },
  {
    slug: 'wind-turbine-pitch-bearing-grease',
    image: '/images/products/wind-turbine-pitch-bearing-grease.webp',
    sku: 'ZSHE-WD-OG/BR',
    category: 'industrial-gear',
    industries: ['wind-energy'],
    name: {
      en: 'Wind Turbine Pitch Open Gear & Main Bearing Synthetic Grease',
      zh: '风电变桨开齿润滑脂与主轴/电机轴承合成脂',
    },
    shortTitle: {
      en: 'Wind Turbine Grease Series',
      zh: '风电变桨与主轴润滑脂',
    },
    tagline: {
      en: '-40°C Cold Pumpability · Anti-fretting, water-washout & salt-mist corrosion resistance',
      zh: '-40℃ 低温泵送性优异 · 抗微动磨损、防海水盐雾腐蚀与剪切稳定',
    },
    summary: {
      en: 'Purpose-built synthetic grease lineup for onshore and offshore wind turbines: covering high-adhesion pitch/yaw open gear grease and shear-stable main-shaft & generator bearing grease. Resists false brinelling, fretting corrosion, and sub-zero pumpability loss.',
      zh: '专为陆上高寒与海上高盐雾风电机组研发的全合成油脂系列，覆盖高粘附风电变桨/偏航开式齿轮脂及抗微动磨损主轴/电机轴承脂，兼顾 -40℃ 低温泵送、反复剪切稳定与防潮防蚀。',
    },
    gradeBadges: ['-40°C to 150°C', 'Anti-Fretting', 'Waterproof'],
    tempRange: '-40°C to 150°C',
    standards: ['DIN 51825 KPHC', 'ASTM D4170 Fretting', 'EMCOR Corrosion 0/0'],
    packaging: ['18 kg Pail', '50 kg Drum', '180 kg Steel Drum'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'Resists fretting corrosion and false brinelling caused by small-angle oscillating pitch and yaw vibrations.',
        'Smooth low-temperature pumpability down to -40°C through long centralized progressive lubrication lines.',
        'Resists water spray, condensation, and coastal salt mist for reliable offshore and mountain wind farms.',
        'High mechanical shear stability prevents softening and leakage over multi-year maintenance intervals.',
      ],
      zh: [
        '优异的抗微动磨损与伪布氏压痕防护，从容应对风电变桨/偏航小角度高频摆动载荷。',
        '-40℃ 高寒环境下仍能在集中润滑管路中顺畅泵送，不卡泵不干结。',
        '抗雨水冲刷、抗冷凝水与沿海盐雾腐蚀，适配陆上山地及近海风电场。',
        '反复机械剪切后稠度高度稳定，大幅降低高空维护频次。',
      ],
    },
    applications: {
      en: [
        'Wind turbine pitch & yaw open ring gears and pinion drives',
        'Main rotor spherical roller bearings and blade pitch bearings',
        'Wind generator electric motor bearings under wind-induced vibration',
      ],
      zh: [
        '风力发电机组变桨与偏航开式齿圈及驱动小齿轮',
        '风电主轴调心滚子轴承与叶片变桨轴承',
        '强振动与宽温差工况的风电发电机轴承',
      ],
    },
    specs: [
      { property: { en: 'Service Temperature Range', zh: '适用温度范围' }, method: 'DIN 51825', value: '-40°C to +150°C' },
      { property: { en: 'NLGI Consistency Grades', zh: 'NLGI 稠度等级' }, method: 'ASTM D217', value: 'NLGI 0 / 1 / 1.5 / 2' },
      { property: { en: 'Dropping Point', zh: '滴点' }, method: 'ASTM D2265', value: '≥ 240°C' },
      { property: { en: 'Four-Ball Weld Load (PD)', zh: '四球烧结负荷 PD' }, method: 'ASTM D2596', value: '≥ 3,150 N' },
      { property: { en: 'Water Washout @ 79°C', zh: '水淋流失量 (79℃)' }, method: 'ASTM D1264', value: '≤ 3.0 %' },
    ],
    hasTds: true,
  },

  // Category 3: High-Temperature & Specialty Greases (4)
  {
    slug: 'pfpe-chemical-resistant-grease',
    image: '/images/products/pfpe-chemical-resistant-grease.webp',
    sku: 'ZSHE-PFPE280',
    category: 'specialty-grease',
    industries: ['steel-metallurgy', 'metalworking', 'power-generation'],
    featured: true,
    name: {
      en: 'Perfluoropolyether (PFPE) Fire- & Chemical-Resistant Grease',
      zh: '全氟聚醚（PFPE）阻燃耐化学腐蚀高温润滑脂',
    },
    shortTitle: {
      en: 'PFPE Extreme-Service Grease',
      zh: 'PFPE 全氟聚醚特种脂',
    },
    tagline: {
      en: 'Up to 280°C · Non-flammable, chemically inert against strong acids, alkalis, fuels & oxygen',
      zh: '耐温高达 280℃ · 不燃不爆、耐强酸碱溶剂与氧化介质的极端工况润滑脂',
    },
    summary: {
      en: 'Thickened with micronized PTFE in a 100% synthetic perfluoropolyether base oil. Chemically inert, non-flammable, and ultra-low vapor pressure — built for chemical valves, corrugated-board & film-stretching bearings, cleanrooms, and extreme-heat industrial zones where hydrocarbon greases fail.',
      zh: '以全氟聚醚（PFPE）为合成基础油、微粉化聚四氟乙烯（PTFE）稠化精制而成。具有化学惰性、不燃、极低挥发度与耐强酸碱溶剂特性，专攻常规烃类润滑脂无法胜任的超高温与强腐蚀设备。',
    },
    gradeBadges: ['-30°C to 280°C', 'Non-Flammable', 'Acid/Solvent Inert'],
    tempRange: '-30°C to 280°C',
    standards: ['ISO 6743-9', 'Zero Flash / Fire Point', 'PTFE Thickened'],
    packaging: ['1 kg Jar', '5 kg Pail', '20 kg Pail'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'Completely non-flammable with zero flash point, safe in high-temperature ovens and oxygen/reactive gas valves.',
        'Resists concentrated acids, alkalis, hydrocarbon solvents, and aggressive chemical process vapors.',
        'Ultra-low evaporation loss extends lifetime lubrication of high-temperature kiln and film-tenter bearings.',
        'Compatible with virtually all elastomers, seals, and engineering plastics.',
      ],
      zh: [
        '无闪点、完全不燃，适配高温烘箱、热定型机与富氧/活性气体阀门润滑。',
        '耐受强酸、强碱、烃类溶剂及腐蚀性化工介质侵蚀，长期不软化流失。',
        '超低高温蒸发损失，显著拉长高温窑炉与薄膜拉伸机轴承免维护周期。',
        '与绝大多数橡胶密封件及工程塑料相容性极佳，不溶胀不开裂。',
      ],
    },
    applications: {
      en: [
        'Corrugated-board roll bearings, BOPP/BOPET film-stretching stenter clips, and bakery/curing ovens',
        'Chemical plant valves, mechanical seals, and vacuum pumps handling corrosive vapors',
        'Cleanroom, semiconductor, and heavy industrial extreme-temperature equipment',
      ],
      zh: [
        '瓦楞纸机高温辊轴承、BOPP/BOPET 薄膜拉幅定型机及超高温烘炉轴承',
        '化工厂强腐蚀介质阀门、机械密封与真空泵',
        '洁净室、电子制造与极端高温重工业精密机构',
      ],
    },
    specs: [
      { property: { en: 'Base Oil Chemistry / Thickener', zh: '基础油 / 稠化剂体系' }, method: 'FTIR', value: 'PFPE / Micronized PTFE' },
      { property: { en: 'Operating Temperature', zh: '连续工作温区' }, method: 'DIN 51825', value: '-30°C to +280°C' },
      { property: { en: 'NLGI Consistency Grade', zh: 'NLGI 稠度等级' }, method: 'ASTM D217', value: 'NLGI 2' },
      { property: { en: 'Evaporation Loss (204°C, 22h)', zh: '高温蒸发损失 (204℃/22h)' }, method: 'ASTM D972', value: '< 1.0 %' },
      { property: { en: 'Density @ 20°C', zh: '密度 (20℃)' }, method: 'GB/T 1884', value: '~1.90 g/cm³' },
    ],
    hasTds: true,
  },
  {
    slug: 'polyurea-high-temp-sintering-grease',
    image: '/images/products/polyurea-high-temp-sintering-grease.webp',
    sku: 'ZSHE-PU220',
    category: 'specialty-grease',
    industries: ['steel-metallurgy', 'mining-cement', 'power-generation'],
    name: {
      en: 'High-Temperature Polyurea Sintering & Electric Motor Grease',
      zh: '耐高温聚脲烧结机与高速电机轴承润滑脂',
    },
    shortTitle: {
      en: 'Polyurea High-Temp Grease',
      zh: '耐高温聚脲润滑脂',
    },
    tagline: {
      en: 'Ashless non-soap thickener · Chemical stability & long-life protection up to 220°C',
      zh: '无金属皂基聚脲体系 · 耐温至 220℃ · 钢铁烧结机、热风机与长寿命电机轴承专用',
    },
    summary: {
      en: 'Organic polyurea-thickened grease formulated for steel sintering pallets, hot-blast fans, and high-speed sealed electric motor bearings. Free from catalytic metal soaps, delivering superior oxidation life, chemical stability, and pumpability in centralized systems.',
      zh: '采用有机聚脲稠化精制基础油并复配高效抗氧防锈添加剂，不含催化氧化的金属皂基，具备优异的高温氧化寿命、耐化学腐蚀性、低噪音与集中润滑泵送稳定性。',
    },
    gradeBadges: ['Up to 220°C', 'NLGI 1 / 2', 'Ashless Polyurea'],
    tempRange: '-25°C to 220°C',
    standards: ['DIN 51825 K2R-25', 'ASTM D3336 High-Temp Bearing Life'],
    packaging: ['15 kg Pail', '50 kg Drum', '180 kg Steel Drum'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'Non-metallic polyurea thickener eliminates soap-catalyzed oil oxidation at sustained high temperatures.',
        'High dropping point (>260°C) resists melting and leakage on sintering pallets and drying cylinders.',
        'Low-noise variant supports quiet, vibration-damped electric motor and fan bearings.',
        'Strong resistance to acidic fume condensation and industrial water spray.',
      ],
      zh: [
        '无金属皂基催化氧化风险，持续高温环境下不硬化结焦、使用寿命成倍提升。',
        '滴点高于 260℃，在烧结机台车、烘缸与热风机轴承上不流失滴油。',
        '可定制低噪音型号，满足高速工业电机轴承静音减振需求。',
        '优异的抗水冲刷与耐工业酸性烟气腐蚀能力。',
      ],
    },
    applications: {
      en: [
        'Steel-plant sintering machine pallet wheel bearings and kiln car bearings',
        'High-speed electric motors, hot-air blowers, and textile dryer cylinders',
        'Continuous-duty metallurgical centralized grease systems',
      ],
      zh: [
        '钢铁厂烧结机台车轴承、环冷机及窑车高温轴承',
        '高速工业电机轴承、热风引风机与烘缸轴承',
        '冶金行业连续运行集中干油润滑系统',
      ],
    },
    specs: [
      { property: { en: 'Thickener Type', zh: '稠化剂类型' }, method: '—', value: 'Di- / Tetra-Polyurea' },
      { property: { en: 'NLGI Grade', zh: 'NLGI 稠度等级' }, method: 'ASTM D217', value: 'NLGI 1 / 2' },
      { property: { en: 'Dropping Point', zh: '滴点' }, method: 'ASTM D2265', value: '≥ 260°C' },
      { property: { en: 'Four-Ball Weld Load (PD)', zh: '四球烧结负荷 PD' }, method: 'ASTM D2596', value: '≥ 3,087 N' },
      { property: { en: 'Water Washout @ 79°C', zh: '水淋流失量 (79℃)' }, method: 'ASTM D1264', value: '≤ 3.5 %' },
    ],
    hasTds: true,
  },
  {
    slug: 'calcium-sulfonate-complex-grease',
    image: '/images/products/calcium-sulfonate-complex-grease.webp',
    sku: 'ZSHE-CSC2',
    category: 'specialty-grease',
    industries: ['steel-metallurgy', 'marine-heavy-machinery', 'mining-cement'],
    name: {
      en: 'Overbased Calcium Sulfonate Complex Waterproof EP Grease',
      zh: '复合磺酸钙重载防水极压润滑脂（连铸/轧机/船舶专用）',
    },
    shortTitle: {
      en: 'Calcium Sulfonate EP Grease',
      zh: '复合磺酸钙润滑脂',
    },
    tagline: {
      en: 'Dropping point >300°C · Extreme water washout & salt-water rust protection for casters & marine decks',
      zh: '滴点 >300℃ · 自带极压抗磨与超强抗水冲刷，专为连铸机、轧机、造纸机与船舶打造',
    },
    summary: {
      en: 'Built around overbased calcium sulfonate complex chemistry that inherently delivers extreme-pressure load capacity and salt-water rust inhibition without aggressive sulfur-phosphorus additives. Retains structural integrity even under direct high-pressure cooling water spray.',
      zh: '依托高碱值复合磺酸钙稠化体系，本身即具备卓越的极压承载性与抗盐水腐蚀能力。在连铸轧机高压冷却水持续冲刷及海洋高湿环境下仍不乳化、不软化、不脱落。',
    },
    gradeBadges: ['Dropping Pt >300°C', 'PD ≥4,000 N', 'Salt-Water Proof'],
    tempRange: '-20°C to 220°C',
    standards: ['DIN 51825 KP2R-20', 'ISO 6743-9 L-XBFHB 2'],
    packaging: ['15 kg Pail', '50 kg Drum', '180 kg Steel Drum'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'Inherent EP load capacity (PD ≥4,000 N) protects roll-neck and caster bearings under violent shock loads.',
        'Negligible consistency loss even when contaminated with water — resists washout on wet-end paper and steel rolls.',
        'Natural salt-water corrosion resistance ideal for marine deck cranes, hatch covers, and port equipment.',
        'Ultra-high dropping point (>300°C) withstands severe radiant heat without liquefying.',
      ],
      zh: [
        '稠化剂自身赋予超强极压性能（PD ≥4000 N），护航轧机与连铸轴承抗强冲击。',
        '遇水不乳化、不软化流失，在连铸高压喷淋水与造纸湿部工况下保持稳固密封。',
        '天然耐海水与盐雾锈蚀，适配船舶甲板吊机、舵机与港口重型装卸设备。',
        '滴点高于 300℃，面对钢厂高温热辐射不熔化、不结硬块。',
      ],
    },
    applications: {
      en: [
        'Steel continuous casting machines, hot/cold rolling mill work-roll bearings',
        'Paper mill wet-end felt rolls and press-section bearings',
        'Marine vessel deck winches, rudder stocks, port cranes, and quarry crushers',
      ],
      zh: [
        '钢铁连铸机扇形段轴承、热轧与冷轧机工作辊轴承',
        '造纸机湿部压榨辊与毛布辊轴承',
        '远洋船舶甲板机械、港口门机及矿山湿式破碎筛分设备',
      ],
    },
    specs: [
      { property: { en: 'Thickener Chemistry', zh: '稠化剂体系' }, method: '—', value: 'Calcium Sulfonate Complex' },
      { property: { en: 'NLGI Consistency', zh: 'NLGI 等级' }, method: 'ASTM D217', value: 'NLGI 1 / 2' },
      { property: { en: 'Dropping Point', zh: '滴点' }, method: 'ASTM D2265', value: '> 300°C' },
      { property: { en: 'Four-Ball Weld Load (PD)', zh: '四球烧结负荷 PD' }, method: 'ASTM D2596', value: '≥ 4,000 N' },
      { property: { en: 'Water Washout @ 79°C', zh: '水淋流失量 (79℃)' }, method: 'ASTM D1264', value: '≤ 1.5 %' },
    ],
    hasTds: true,
  },
  {
    slug: 'high-temp-complex-lithium-grease',
    image: '/images/products/high-temp-complex-lithium-grease.webp',
    sku: 'ZSHE-CLX123',
    category: 'specialty-grease',
    industries: ['mining-cement', 'marine-heavy-machinery', 'metalworking'],
    name: {
      en: 'High-Temperature Complex Lithium EP Grease (NLGI 1 / 2 / 3)',
      zh: '高温复合锂基极压耐磨润滑脂（NLGI 1# / 2# / 3#）',
    },
    shortTitle: {
      en: 'Complex Lithium EP Grease',
      zh: '高温复合锂基脂',
    },
    tagline: {
      en: 'NLGI 1 / 2 / 3 · Versatile heavy-duty bearing & hub grease · Cartridges & bulk drums',
      zh: 'NLGI 1# / 2# / 3# 全规格 · 重载轴承与轮毂通用主力出口脂，支持黄油弹与大桶',
    },
    summary: {
      en: 'High-dropping-point (>260°C) complex lithium soap grease reinforced with EP anti-wear, antioxidant, and rust-inhibiting additives. Our most versatile export grease for construction machinery, heavy truck wheel hubs, industrial bearings, and general plant lubrication — also available in MoS₂-fortified and 400g cartridge formats.',
      zh: '滴点高于 260℃ 的复合锂基极压抗磨润滑脂，兼具优异机械安定性、防锈性与高低温适应力，广泛覆盖工程机械、重卡轮毂与工业重载轴承；同步供应二硫化钼增强型、通用锂基脂与 400g 便携黄油弹。',
    },
    gradeBadges: ['NLGI 1 / 2 / 3', 'Dropping Pt ≥260°C', '400g Cartridge / 180kg'],
    tempRange: '-25°C to 180°C',
    standards: ['DIN 51825 KP2P-25', 'NLGI GC-LB Performance'],
    packaging: ['400g Cartridge', '15 kg Pail', '180 kg Steel Drum'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'One versatile multi-purpose EP grease consolidates plant inventory across bearings, pins, and hubs.',
        'Dropping point ≥260°C handles heavy braking heat on wheel hubs and loaded industrial bearings.',
        'Optional 3% MoS₂ fortified grade available for high-shock excavator pins and slow-moving joints.',
        'Flexible export packaging from 400g grease-gun cartridges to 180 kg drums and OEM private-label pails.',
      ],
      zh: [
        '一脂多用，简化客户工厂轴承、销轴与轮毂库存管理，性价比突出。',
        '滴点 ≥260℃，从容承受重型卡车刹车传导热与工业重载轴承高温。',
        '可选配二硫化钼（MoS₂）加强型，适配挖掘机销轴与高冲击低速关节。',
        '支持 400g 黄油弹、15kg 桶到 180kg 大钢桶及外贸 OEM 定制包装。',
      ],
    },
    applications: {
      en: [
        'Heavy-duty wheel hubs, construction excavators, loaders, and agricultural equipment',
        'General industrial rolling and plain bearings under high load and vibration',
        'Distributor private-label (OEM) retail & industrial maintenance grease lines',
      ],
      zh: [
        '重型车辆轮毂、挖掘机、装载机与矿山工程机械关节轴承',
        '通用制造业高负荷、强振动滚动轴承与滑动轴承',
        '海外代理商自主品牌（OEM）工业与车用黄油主力产品线',
      ],
    },
    specs: [
      { property: { en: 'NLGI Grades Available', zh: '可选 NLGI 稠度' }, method: 'ASTM D217', value: 'NLGI 1 / 2 / 3' },
      { property: { en: 'Dropping Point', zh: '滴点' }, method: 'ASTM D2265', value: '≥ 260°C' },
      { property: { en: 'Four-Ball Weld Load (PD)', zh: '四球烧结负荷 PD' }, method: 'ASTM D2596', value: '≥ 2,500 N' },
      { property: { en: 'Oil Separation (100°C, 24h)', zh: '钢网分油 (100℃/24h)' }, method: 'SH/T 0324', value: '≤ 5.0 %' },
      { property: { en: 'Copper Corrosion (100°C, 24h)', zh: '铜片腐蚀 (100℃/24h)' }, method: 'ASTM D4048', value: '1b' },
    ],
    hasTds: true,
  },

  // Category 4: High-Temperature Chain Oils & Pastes (2)
  {
    slug: 'synthetic-high-temp-chain-oil',
    image: '/images/products/synthetic-high-temp-chain-oil.webp',
    sku: 'ZSHE-HT200',
    category: 'high-temp-chain',
    industries: ['metalworking', 'steel-metallurgy'],
    featured: true,
    name: {
      en: 'Synthetic High-Temperature Chain Oil (Up to 230°C Continuous)',
      zh: '全合成高温链条油（持续耐温 230℃ · 低挥发少结焦）',
    },
    shortTitle: {
      en: '230°C Synthetic Chain Oil',
      zh: '全合成高温链条油',
    },
    tagline: {
      en: '195 mm²/s @40°C · 270°C Flash Point · Only 7.5 mg coking @280°C/3h for curing & paint ovens',
      zh: '40℃ 粘度 195 mm²/s · 闪点 270℃ · 280℃/3h 结焦量仅 7.5 mg，岩棉/喷涂/定型机专用',
    },
    summary: {
      en: 'Formulated from thermally stable synthetic ester base stock with extreme-pressure anti-wear and antioxidant additives. Achieves an optimal balance between low volatility and ultra-clean coking (7.5 mg at 280°C/3h), preventing oven-chain seizure in rockwool curing lines, automotive paint ovens, and textile stenters.',
      zh: '采用全合成基础油复配特种抗氧与极压抗磨添加剂精制而成，在高温低挥发与极低残碳结焦（280℃/3h 仅 7.5 mg）之间实现精准平衡，渗透性强、不滴漏、无毒烟，广泛用于岩棉固化炉、汽车喷涂烘房与纺织拉幅定型机。',
    },
    gradeBadges: ['Up to 230°C', 'Flash 270°C', '7.5 mg Coking'],
    tempRange: '-20°C to 230°C',
    standards: ['GB/T 265 / 3536', 'SH/T 0189', 'Heavy-Metal & Chlorine Free'],
    packaging: ['20L Pail', '208L Steel Drum'],
    containerStyle: 'pail-20',
    benefits: {
      en: [
        'Ultra-low coking residue (7.5 mg at 280°C for 3 hours) eliminates hard carbon buildup and conveyor jitter.',
        '270°C open flash point and low evaporation loss extend automatic relubrication intervals.',
        'Deep capillary penetration reaches chain pins and bushings while maintaining high-load anti-wear film (wear scar ≤0.43 mm).',
        'Zero heavy metals, chlorine, or toxic thermal fumes — safe for automotive paint shops and textile finishing.',
      ],
      zh: [
        '280℃ 恒温 3 小时结焦量仅 7.5 mg，大幅抑制顽固积碳与烘房链条卡滞抖动。',
        '270℃ 高开口闪点配低挥发设计，显著延长自动加注补油周期、降低油耗。',
        '渗透性与粘附性俱佳，直达链条销轴摩擦副，四球磨斑直径 ≤0.43 mm。',
        '不含重金属、氯及有毒挥发物，契合汽车涂装与纺织定型洁净车间要求。',
      ],
    },
    applications: {
      en: [
        'Rockwool and mineral-wool curing oven conveyor chains',
        'Automotive & appliance powder-coating and paint baking lines (200°C+)',
        'Textile stenter frames, PVC calendaring lines, and wood-panel press chains',
      ],
      zh: [
        '岩棉、玻璃棉固化炉高温输送链条与齿轮',
        '汽车及家电喷涂烤漆线 200℃+ 烘房传动链条',
        '纺织印染拉幅定型机、PVC 生产线与人造板连续压机链条',
      ],
    },
    specs: [
      { property: { en: 'Base Oil Viscosity @ 40°C', zh: '基础油粘度 (40℃)' }, method: 'GB/T 265', value: '195 mm²/s' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'GB/T 3536', value: '270°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'GB/T 3535', value: '< -20°C' },
      { property: { en: 'Coking Residue (280°C, 3h)', zh: '高温结焦量 (280℃/3h)' }, method: 'Lab Thermal Test', value: '7.5 mg' },
      { property: { en: 'Four-Ball Wear Scar', zh: '四球磨斑直径' }, method: 'SH/T 0189', value: '≤ 0.43 mm' },
      { property: { en: 'Copper Corrosion (100°C, 24h)', zh: '铜片腐蚀 (100℃/24h)' }, method: 'GB/T 5096', value: '1b' },
      { property: { en: 'Distilled Water Rust Test', zh: '液相锈蚀（蒸馏水）' }, method: 'GB/T 11143', value: 'Pass (No Rust)' },
    ],
    hasTds: true,
  },
  {
    slug: 'high-temp-anti-seize-compound',
    image: '/images/products/high-temp-anti-seize-compound.webp',
    sku: 'ZSHE-AS1100',
    category: 'high-temp-chain',
    industries: ['power-generation', 'steel-metallurgy', 'mining-cement'],
    name: {
      en: 'High-Temperature Nano-Solid Anti-Seize & Bolt Assembly Paste',
      zh: '耐高温纳米固体防卡剂与重载螺栓装配膏',
    },
    shortTitle: {
      en: 'High-Temp Anti-Seize Paste',
      zh: '高温防卡与螺栓装配膏',
    },
    tagline: {
      en: 'Solid-film protection up to 1,100°C · Prevents thread galling, seizing & corrosive bolt lockup',
      zh: '固体膜防护耐温至 1,100℃ · 防止高温法兰螺栓咬死、烧结卡死与降阻降噪',
    },
    summary: {
      en: 'Synthetic carrier paste densely loaded with synergistic nano-solid lubricants engineered to protect turbine casing bolts, furnace flanges, exhaust manifolds, and heavy-equipment fasteners from seizure, fretting, and galvanic corrosion during extreme thermal cycling.',
      zh: '以合成载体复配高含量纳米级固体润滑材料，专为汽轮机缸体螺栓、石化高温法兰、窑炉紧固件及重载装配界面设计，有效防止高温烧结咬死、螺纹拉伤与电偶腐蚀，确保长期服役后仍可无损拆卸。',
    },
    gradeBadges: ['Up to 1,100°C Solid Film', 'Anti-Galling', 'Consistent Torque'],
    tempRange: '-30°C to 1,100°C (Solid Film)',
    standards: ['Extreme-Temp Assembly Grade', 'Lead-Free Formulation'],
    packaging: ['500 g Brush-Top Can', '1 kg Can', '15 kg Pail'],
    containerStyle: 'pail-grease',
    benefits: {
      en: [
        'Prevents thread galling, cold welding, and thermal seizure on stainless steel and alloy fasteners.',
        'Delivers repeatable K-factor torque-tension control during flange tightening and turbine assembly.',
        'Resists steam, acidic condensate, and corrosive furnace atmospheres for clean nondestructive disassembly.',
        'Also available in specialized noise-damping bolt assembly grease for wind and rail fasteners.',
      ],
      zh: [
        '彻底杜绝不锈钢与耐热合金螺栓在高温下的咬合、拉丝与烧结卡死。',
        '摩擦系数稳定，确保法兰与汽轮机缸体紧固时的预紧力精准一致。',
        '耐高温蒸汽与腐蚀性气氛，多年服役后依然可以轻松无损拆解。',
        '同步提供风电及装备专用降阻降噪螺栓润滑脂。',
      ],
    },
    applications: {
      en: [
        'Steam & gas turbine casing studs, boiler manifold flanges, and heat-exchanger bolts',
        'Refinery, steel-mill furnace doors, kiln bolts, and exhaust fasteners',
        'Heavy-duty press-fit bushings, splines, and slow-sliding high-temperature guides',
      ],
      zh: [
        '汽轮机/燃气轮机缸体螺栓、锅炉高温法兰与换热器紧固件',
        '石化炼厂、钢厂窑炉炉门及高温排气管路螺栓',
        '重型压配衬套、花键及高温低速滑动导轨装配',
      ],
    },
    specs: [
      { property: { en: 'Solid Lubricant Protection Limit', zh: '固体润滑膜耐温上限' }, method: 'Thermal Limit', value: 'Up to 1,100°C' },
      { property: { en: 'Carrier Fluid Range', zh: '基础载体工作温区' }, method: 'DIN 51825', value: '-30°C to +260°C' },
      { property: { en: 'NLGI Consistency', zh: 'NLGI 稠度等级' }, method: 'ASTM D217', value: 'NLGI 1–2' },
      { property: { en: 'Four-Ball Weld Load (PD)', zh: '四球烧结负荷 PD' }, method: 'ASTM D2596', value: '≥ 4,500 N' },
    ],
    hasTds: true,
  },
];
