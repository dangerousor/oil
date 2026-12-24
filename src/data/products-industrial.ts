import type { ProductItem } from './catalog-meta';

export const INDUSTRIAL_PRODUCTS: ProductItem[] = [
  // Category 5: Gas Engine, Compressor & Marine Oils (4)
  {
    slug: 'low-ash-gas-engine-oil',
    image: '/images/products/low-ash-gas-engine-oil.webp',
    sku: 'ZSHE-GE2000/3000',
    category: 'engine-compressor-marine',
    industries: ['power-generation'],
    featured: true,
    name: {
      en: 'Low-Ash Gas Engine Oil (Biogas, Landfill, Natural & Coking Gas)',
      zh: '低灰分燃气发电内燃机油（沼气 / 瓦斯 / 天然气 / 焦化气）',
    },
    shortTitle: {
      en: 'Low-Ash Gas Engine Oil',
      zh: '燃气发电内燃机油',
    },
    tagline: {
      en: '15W-40 / SAE 40 · 4,000–6,000h Drain · TBN ≥7–9 · Sulfated Ash <0.6–1.0% · SRV 0.100',
      zh: '15W-40 / SAE 40 · 4,000–6,000 小时换油 · 碱值 ≥7–9 · 超微合金修复抗磨',
    },
    summary: {
      en: 'Engineered for stationary power-generation gas engines burning corrosive biogas, landfill gas, coalbed methane, or coking gas. Nano-alloy anti-wear technology neutralizes acidic combustion condensates while maintaining <0.6–1.0% low sulfated ash to prevent spark-plug and valve deposits.',
      zh: '专为燃用沼气、垃圾填埋气、煤层瓦斯气、焦化气及天然气的发电内燃机组研发。融合超微合金抗磨修复技术与高碱值中和体系，有效抵御含硫酸性气体腐蚀，同时控制硫酸盐灰分 <0.6–1.0%，显著减少积碳与气门堵塞。',
    },
    gradeBadges: ['SAE 40 / 15W-40', 'Ash <0.6–1.0%', '4,000–6,000h'],
    tempRange: '-25°C to 150°C',
    standards: ['GB/T 265 / 2433', 'ASTM D4951', 'Low-Ash Stationary Gas Class'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'Proven in lab benchmarking: 0.351 mm four-ball wear scar and 0.100 SRV friction coefficient, outperforming major imported benchmarks.',
        'DSC thermal oxidation peak delayed to 9.8 minutes with minimal 1.859 mg TGA mass loss for cleaner bearings after 6,000 hours.',
        'Two tailored grades: GE-2000 (TBN ≥9.0, Ash <1.0%) for sour biogas/landfill gas and GE-3000 (TBN ≥7.0, Ash <0.6%) for natural gas.',
        'Prevents sludge formation, spark-plug fouling, and valve-seat recession under continuous 24/7 base-load operation.',
      ],
      zh: [
        '实验室对比验证：四球磨斑直径 0.351 mm、SRV 摩擦系数 0.100，抗磨减摩指标优于多款主流进口品牌。',
        'DSC 热重氧化峰延至 9.8 分钟、失重仅 1.859 mg，实机 6,000 小时运行后缸连瓦依然光洁无油泥擦伤。',
        '双梯度配置：GE-2000（碱值 ≥9.0，灰分 <1.0%）专攻高腐蚀沼气/填埋气；GE-3000（灰分 <0.6%）面向清洁天然气。',
        '有效抑制油泥产生与气门堵塞，降低发电机组停机大修频率。',
      ],
    },
    applications: {
      en: [
        'Landfill gas, biogas, sewage gas, and coalbed methane cogeneration engines',
        'Natural gas & shale gas stationary industrial generator sets',
        'Coking gas and refinery off-gas industrial power units',
      ],
      zh: [
        '垃圾填埋气、沼气、煤层瓦斯气及焦化气等复杂气源发电内燃机组',
        '天然气分布式热电联产（CHP）发电机组',
        '高负荷连续运行燃气动力及驱动发动机',
      ],
    },
    specs: [
      { property: { en: 'Kinematic Viscosity @ 100°C (GE-2000 / 3000)', zh: '运动粘度 (100℃, 2000 / 3000型)' }, method: 'GB/T 265', value: '14.9 / 12.9 mm²/s' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'GB/T 3536', value: '236°C' },
      { property: { en: 'Pour Point (GE-2000 / 3000)', zh: '倾点 (2000 / 3000型)' }, method: 'GB/T 3535', value: '-15°C / -30°C' },
      { property: { en: 'Total Base Number (TBN, KOH)', zh: '总碱值 TBN (2000 / 3000型)' }, method: 'SH/T 0251', value: '≥ 9.0 / ≥ 7.0 mg/g' },
      { property: { en: 'Sulfated Ash (GE-2000 / 3000)', zh: '硫酸盐灰分 (2000 / 3000型)' }, method: 'GB/T 2433', value: '< 1.0% / < 0.6%' },
      { property: { en: 'Four-Ball Wear Scar / SRV Friction', zh: '四球磨斑 / SRV 摩擦系数' }, method: 'Lab Tribology', value: '0.351 mm / 0.100' },
      { property: { en: 'CCS Dynamic Viscosity @ -20°C', zh: '低温动力粘度 (-20℃)' }, method: 'GB/T 6538', value: '5,425 mPa·s' },
    ],
    hasTds: true,
  },
  {
    slug: 'special-gas-compressor-oil',
    image: '/images/products/special-gas-compressor-oil.webp',
    sku: 'ZSHE-CMP6000',
    category: 'engine-compressor-marine',
    industries: ['power-generation', 'mining-cement', 'steel-metallurgy'],
    name: {
      en: 'Special-Gas & Long-Life Synthetic Air Compressor Oil (5,000–6,000H)',
      zh: '特殊气源定制压缩机油 & 5000–6000H 长寿命空压机油',
    },
    shortTitle: {
      en: 'Special-Gas & Screw Compressor Oil',
      zh: '特殊气源与长寿命空压机油',
    },
    tagline: {
      en: '260°C Flash Point · Copper Corrosion 1a · Built for acidic process gas & rotary screw compressors',
      zh: '闪点 260℃ · 铜片腐蚀 1a 级 · 抵御酸性复杂气源侵蚀与 5000–6000H 螺杆空压机长效防护',
    },
    summary: {
      en: 'Available in both hydrocracked/synthetic rotary-screw air compressor grades (ISO VG 32/46/68, 5,000–6,000h life) and customized special-gas formulations (ISO VG 100/110) built to resist acidic gas dilution, valve coking, and bearing corrosion in chemical and energy gas compression.',
      zh: '覆盖 5,000–6,000 小时全合成/半合成螺杆空压机油（ISO VG 32/46/68）及深度精制特殊气源压缩机油（40℃ 粘度 110 mm²/s）。专为应对含酸腐蚀性气源、高温排气阀积碳与连续高压运行工况而打造。',
    },
    gradeBadges: ['5,000–6,000H', 'Flash 260°C', 'Copper 1a'],
    tempRange: '-15°C to 180°C',
    standards: ['ISO 6743-3 DAJ / DAG', 'DIN 51506 VDL', 'GB/T 5096 1a'],
    packaging: ['18L Pail', '20L Pail', '200L Steel Drum'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        '260°C open flash point and low volatility minimize discharge carbon deposits and compressor fire risk.',
        'Grade 1a copper corrosion protection shields oil coolers, bronze bushings, and valves from acidic gas attack.',
        'Controlled detergency and dispersancy keep discharge valves and oil-gas separators clean over 5,000–6,000 hours.',
        'Custom gas-composition matching available for sour natural gas, refinery gas, CO₂, and biogas compressors.',
      ],
      zh: [
        '开口闪点达 260℃ 且挥发度低，显著抑制排气阀积碳与高温燃爆隐患。',
        '铜片腐蚀 1a 级，卓越抗氧化与中和防护能力保护油冷器、铜套与阀片免受酸性气源腐蚀。',
        '清净分散与分水性能出色，5,000–6,000 小时运转油分芯不堵塞、不乳化。',
        '支持按客户实际工艺气体成分（酸性气、沼气、石化尾气等）定制专属压缩机油配方。',
      ],
    },
    applications: {
      en: [
        'Rotary screw and vane air compressors operating at high discharge temperatures',
        'Reciprocating and screw process-gas compressors handling acidic or complex gas streams',
        'Chemical, petrochemical, mining, and power-plant compressed gas stations',
      ],
      zh: [
        '高温连续运行的工业螺杆式与滑片式空气压缩机',
        '含酸性介质或复杂气源的往复式/螺杆式工艺气体压缩机',
        '化工、能源、矿山及大型制造业空压站系统',
      ],
    },
    specs: [
      { property: { en: 'Kinematic Viscosity @ 40°C (Special-Gas Grade)', zh: '运动粘度 (40℃, 特殊气源型)' }, method: 'GB/T 265', value: '110 mm²/s (Air: VG 32/46/68)' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'SH/T 2541 / ASTM D92', value: '260°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'GB/T 3535', value: '-15°C' },
      { property: { en: 'Copper Corrosion (100°C, 24h)', zh: '铜片腐蚀 (100℃/24h)' }, method: 'GB/T 5096', value: '1a' },
      { property: { en: 'Distilled Water Rust Test', zh: '液相锈蚀（蒸馏水）' }, method: 'GB/T 11143', value: 'Pass (No Rust)' },
      { property: { en: 'Low-Temp Dynamic Viscosity @ -5°C', zh: '低温动力粘度 (-5℃)' }, method: 'GB/T 22235', value: '5,220 mPa·s' },
    ],
    hasTds: true,
  },
  {
    slug: 'marine-cylinder-engine-oil',
    image: '/images/products/marine-cylinder-engine-oil.webp',
    sku: 'ZSHE-MR4030/5030',
    category: 'engine-compressor-marine',
    industries: ['marine-heavy-machinery'],
    name: {
      en: 'Marine Cylinder & Trunk Piston Engine Oil (3008# / 4030# / 5030# / DCD4008)',
      zh: '船用气缸油与高中低速船用发动机机油（3008# / 4030# / 5030# / DCD4008）',
    },
    shortTitle: {
      en: 'Marine Cylinder & Engine Oil',
      zh: '船用气缸油与船用机油',
    },
    tagline: {
      en: 'SAE 30 / 40 / 50 · TBN 8–70 customizable · Proven high-volume supply for coastal & ocean fleets',
      zh: 'SAE 30 / 40 / 50 · 碱值可按燃料含硫量定制 · 适配高中低速船用主辅机与重柴发动机',
    },
    summary: {
      en: 'Heavy-duty marine lubricants tailored for low-speed crosshead cylinder lubrication and medium/high-speed trunk piston marine diesel engines. High thermal detergency and customizable TBN neutralize sulfuric acid wear from marine fuels, backed by high-volume domestic fleet supply.',
      zh: '覆盖低速十字头二冲程船用气缸油及中高速筒状活塞船用柴油机油（3008#、4030#、5030#、DCD4008 等），同步提供工业重负荷 CK-4 柴油机油。卓越碱值中和能力与高温清净性保护缸套活塞环不拉缸、少积碳。',
    },
    gradeBadges: ['3008# / 4030# / 5030#', 'DCD4008', 'Custom TBN'],
    tempRange: '-15°C to 150°C',
    standards: ['SAE 30 / 40 / 50', 'API CF / CK-4 Options', 'Marine Fuel Sulfur Matched'],
    packaging: ['20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'Acid-neutralizing TBN matched to low-sulfur MGO/VLSFO or high-sulfur HFO marine bunker fuels.',
        'Strong piston-ring detergency keeps undercrowns and ring grooves free of carbon lacquer.',
        'Excellent water shedding and centrifuge separability protect main bearings against seawater ingress.',
        'Custom TBN blending and direct Qingdao Port vessel/distributor replenishment available.',
      ],
      zh: [
        '可根据船舶实际使用轻柴油或高硫重油精准定制总碱值（TBN），抑制酸性腐蚀磨损。',
        '高温清净分散性优异，有效防止活塞环槽积碳粘结与气缸套拉伤。',
        '抗乳化与离心分水性能出色，降低舱底水/海水渗入造成的轴承损伤。',
        '紧邻青岛港，支持船供贸易商整柜直发及 OEM 定制灌装。',
      ],
    },
    applications: {
      en: [
        'Two-stroke low-speed marine crosshead engine cylinder lubrication',
        'Four-stroke medium- and high-speed coastal vessels, tugs, fishing fleets, and marine gensets',
        'Heavy-duty industrial and off-highway diesel engines (API CK-4 series)',
      ],
      zh: [
        '远洋与近海船舶二冲程低速主发动机气缸润滑',
        '拖轮、工程船、渔船及船用辅机发电机组中高速柴油机',
        '矿卡及工程机械重负荷柴油机（同步配套 API CK-4 系列）',
      ],
    },
    specs: [
      { property: { en: 'Available Grades', zh: '主力牌号' }, method: 'SAE / Marine', value: '3008# / 4030# / 5030# / DCD4008' },
      { property: { en: 'Kinematic Viscosity @ 100°C', zh: '运动粘度 (100℃)' }, method: 'ASTM D445', value: '11.5–21.9 mm²/s (By Grade)' },
      { property: { en: 'Total Base Number (TBN)', zh: '总碱值 TBN 范围' }, method: 'ASTM D2896', value: '8–70 mgKOH/g (Customizable)' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '≥ 220°C' },
    ],
    hasTds: true,
  },
  {
    slug: 'low-vapor-vacuum-pump-oil',
    image: '/images/products/low-vapor-vacuum-pump-oil.webp',
    sku: 'ZSHE-VP100',
    category: 'engine-compressor-marine',
    industries: ['metalworking', 'steel-metallurgy', 'power-generation'],
    name: {
      en: 'Low Saturated Vapor Pressure Vacuum Pump Oil',
      zh: '低饱和蒸汽压抗氧化真空泵油（ISO VG 68 / 100）',
    },
    shortTitle: {
      en: 'Vacuum Pump Oil',
      zh: '低蒸汽压真空泵油',
    },
    tagline: {
      en: 'Narrow-cut molecularly refined base · Fast ultimate vacuum & strong oxidation/emulsion resistance',
      zh: '窄馏分深度精制基础油 · 低饱和蒸汽压、极限真空稳定、密封防锈抗乳化',
    },
    summary: {
      en: 'Narrow-fraction deeply hydrorefined vacuum pump oil delivering ultra-low saturated vapor pressure to prevent oil back-streaming and reach target ultimate vacuum rapidly. Protects rotary-vane and slide-valve pumps against water vapor emulsification and thermal degradation.',
      zh: '采用窄馏分分子级深度精制基础油与抗氧化防锈体系，饱和蒸汽压极低，确保旋片式与滑阀式真空泵快速建立并稳定维持高极限真空，同时具备优异密封性与抗水汽乳化能力。',
    },
    gradeBadges: ['ISO VG 68 / 100', 'Low Vapor Pressure', 'Fast Water Shedding'],
    tempRange: '-10°C to 120°C',
    standards: ['ISO 6743-3 DVC', 'SH/T 0528'],
    packaging: ['18L Pail', '20L Pail', '200L Steel Drum'],
    containerStyle: 'pail-20',
    benefits: {
      en: [
        'Low saturated vapor pressure prevents oil mist back-diffusion into vacuum chambers.',
        'Tight dynamic sealing between vanes and stators accelerates pump-down time.',
        'Rapid water separation resists milky emulsification when evacuating humid industrial processes.',
        'High oxidation stability minimizes sludge and vane sticking during continuous vacuum runs.',
      ],
      zh: [
        '极低饱和蒸汽压，避免油气返流污染真空腔体与被加工工件。',
        '动态间隙密封性好，显著提升抽气效率并稳固保持高真空度。',
        '优异分水抗乳化性能，应对含水汽抽真空工艺不易白化变质。',
        '高温抗氧化安定性强，防止旋片卡滞与泵腔油泥沉积。',
      ],
    },
    applications: {
      en: [
        'Rotary-vane, piston, and slide-valve industrial vacuum pumps',
        'Vacuum heat-treatment furnaces, coating chambers, and transformer oil degassing units',
        'Packaging, pharmaceutical, and chemical vacuum distillation systems',
      ],
      zh: [
        '旋片式、滑阀式与往复式工业机械真空泵',
        '真空热处理炉、真空镀膜设备及电力变压器真空滤油机',
        '化工真空蒸馏与工业包装抽真空系统',
      ],
    },
    specs: [
      { property: { en: 'ISO Viscosity Grades', zh: '粘度等级' }, method: 'ISO 3448', value: 'ISO VG 68 / 100' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '≥ 240°C' },
      { property: { en: 'Pour Point', zh: '倾点' }, method: 'ASTM D97', value: '≤ -12°C' },
      { property: { en: 'Ultimate Partial Pressure', zh: '极限全压力表现' }, method: 'SH/T 0528', value: '≤ 6.0 × 10⁻² Pa' },
    ],
    hasTds: true,
  },

  // Category 6: Hydraulic & Mining Fluids (2)
  {
    slug: 'anti-wear-high-pressure-hydraulic-oil',
    image: '/images/products/anti-wear-high-pressure-hydraulic-oil.webp',
    sku: 'ZSHE-HM46/HV46',
    category: 'hydraulic-mining',
    industries: ['marine-heavy-machinery', 'mining-cement', 'metalworking'],
    name: {
      en: 'High-Pressure Anti-Wear & Low-Pour Hydraulic Oil (L-HM / L-HV)',
      zh: '高压抗磨液压油与极寒低凝液压油（ISO VG 32 / 46 / 68）',
    },
    shortTitle: {
      en: 'Anti-Wear & Low-Pour Hydraulic',
      zh: '高压抗磨与低凝液压油',
    },
    tagline: {
      en: 'DIN 51524 Part 2 (HLP) & Part 3 (HVLP) · Core export workhorse for excavators, presses & CNC',
      zh: 'DIN 51524 HLP / HVLP · 挖掘机、注塑机、压机与高寒工程机械核心出口主力液压油',
    },
    summary: {
      en: 'Formulated in both standard high-pressure L-HM (HLP) and ultra-low-pour-point L-HV (HVLP) grades to cover standard factory hydraulics and sub-zero outdoor construction/mining equipment. Delivers proven vane/piston pump protection, rapid air release, and filterability.',
      zh: '涵盖高压抗磨 L-HM（HLP）与极低凝点宽温 L-HV（HVLP）两大主力系列，专为挖掘机、装载机、注塑机、数控机床与轧钢液压站设计，兼具出色高压抗磨性、防锈抗乳化与精密滤芯通过性。',
    },
    gradeBadges: ['ISO VG 32 / 46 / 68', 'HLP & HVLP', 'Export Bestseller'],
    tempRange: '-40°C (HV) to 100°C',
    standards: ['DIN 51524 Part 2 & 3', 'ISO 11158 HM / HV', 'Parker Denison HF-0 Class'],
    packaging: ['18L / 20L Pail', '200L Steel Drum', '1000L IBC Tote'],
    containerStyle: 'drum-200',
    benefits: {
      en: [
        'High-pressure ZDDP and ashless anti-wear options protect axial-piston and vane pumps up to 35+ MPa.',
        'L-HV cold-climate grade maintains low-temperature startup flow down to -40°C for CIS, Russian, and alpine sites.',
        'Superior hydrolytic stability and fine filtration performance prevent proportional servo-valve sticking.',
        'Factory-direct container pricing with full OEM private-label drum customization.',
      ],
      zh: [
        '高压抗磨保护优异，守护 35 MPa 以上柱塞泵与叶片泵长期运行低磨损。',
        'L-HV 低凝型凝点低至 -40℃ 以下，从容应对俄罗斯、中亚及高寒矿区冬季冷启动。',
        '水解安定性与精密过滤通过性出色，防止精密比例阀与伺服阀卡滞。',
        '自有工厂直供整柜，极具出口性价比并全面支持代理商 OEM 贴牌。',
      ],
    },
    applications: {
      en: [
        'Excavators, loaders, cranes, dump trucks, and outdoor mining hydraulic machinery',
        'Injection molding machines, hydraulic presses, die-casting, and CNC machine tools',
        'Marine deck hydraulic winches and cold-region mobile equipment (L-HV)',
      ],
      zh: [
        '工程机械挖掘机、装载机、吊车与矿山移动液压装备',
        '注塑机、油压机、机床与工业生产线集中液压站',
        '高寒地区户外机械及港口/船舶甲板液压系统（L-HV 低凝型）',
      ],
    },
    specs: [
      { property: { en: 'ISO Viscosity Grades', zh: '可选粘度等级' }, method: 'ISO 3448', value: 'ISO VG 32 / 46 / 68' },
      { property: { en: 'Viscosity Index (HM / HV)', zh: '粘度指数 (HM / HV)' }, method: 'ASTM D2270', value: '≥ 100 / ≥ 140' },
      { property: { en: 'Pour Point (HM / HV)', zh: '倾点 (HM / HV)' }, method: 'ASTM D97', value: '≤ -15°C / ≤ -40°C' },
      { property: { en: 'Open Flash Point (COC)', zh: '开口闪点' }, method: 'ASTM D92', value: '≥ 210°C' },
      { property: { en: 'Demulsibility @ 54°C', zh: '抗乳化时间 (54℃)' }, method: 'ASTM D1401', value: '≤ 15 min' },
    ],
    hasTds: true,
  },
  {
    slug: 'coal-mining-hfas-concentrate',
    image: '/images/products/coal-mining-hfas-concentrate.webp',
    sku: 'ZSHE-HFAS10/15/20',
    category: 'hydraulic-mining',
    industries: ['mining-cement'],
    featured: true,
    name: {
      en: 'Concentrated Hydraulic Support Fluid for Coal Mining (HFAS 10-5 / 15-5 / 20-5)',
      zh: '煤矿液压支架用浓缩液（HFAS 10-5 / 15-5 / 20-5 水溶性型）',
    },
    shortTitle: {
      en: 'Mining HFAS Support Fluid',
      zh: '煤矿液压支架浓缩液',
    },
    tagline: {
      en: '5% Dilution Concentrate · Hard-water stable, fire-safe & anti-corrosion · Top-volume factory SKU',
      zh: '5% 比例兑水浓缩液 · 抗硬水稳定、阻燃防锈、护密封件 · 1688 工厂高销量王牌单品',
    },
    summary: {
      en: 'Water-soluble synthetic hydraulic support concentrate diluted at 5% with mine water for underground longwall coal mining shields and roof supports. Engineered for superior hard-water stability, anti-rust cylinder protection, and seal compatibility — saving ocean freight through concentrated export.',
      zh: '专为井下综采煤矿液压支架设计的水溶性浓缩液（HFAS 10-5 / 15-5 / 20-5），按 5% 比例与矿井水配比即成稳定透明微乳/合成工作液。抗硬水能力强、防锈润滑与护密封优异，浓缩形态大幅节省海运物流成本。',
    },
    gradeBadges: ['HFAS 10-5 / 15-5 / 20-5', '5% Concentrate', 'Hard-Water Stable'],
    tempRange: '0°C to 60°C (Diluted)',
    standards: ['MT 76-2011', 'ISO 12922 HFAE / HFAS', 'Coal Mine Safety Compliant'],
    packaging: ['200L Steel / HDPE Drum', '1000L IBC Tote'],
    containerStyle: 'ibc-fluid',
    benefits: {
      en: [
        'Concentrated 5% dilution cuts export shipping volume and freight cost by up to 95% vs. ready-to-use fluids.',
        'Remains crystal-clear and stable in high-hardness mine water without soap scumming or valve clogging.',
        'Strong corrosion protection and anti-wear lubricity extend hydraulic prop, jack, and solenoid valve life.',
        'Low foaming and biostable chemistry prevent bacterial odor and elastomer seal swelling.',
      ],
      zh: [
        '高浓缩 5% 兑水使用，相比成品液可节省 95% 以上海运仓位与运费成本。',
        '耐受高硬度矿井水质，稀释液澄清稳定、不析皂、不堵塞电液控先导阀。',
        '优异防锈防腐蚀与润滑性，显著延长支架立柱、千斤顶与泵站寿命。',
        '低泡且抗生物降解发臭，与丁腈/聚氨酯密封件高度相容。',
      ],
    },
    applications: {
      en: [
        'Underground longwall coal-mining hydraulic roof supports and shields',
        'Electro-hydraulic control valves and high-pressure emulsion pump stations',
        'Export coal mining operators across Indonesia, Australia, CIS, South Africa, and India',
      ],
      zh: [
        '井下综采工作面液压支架立柱与推移千斤顶系统',
        '煤矿电液控支架阀组与高压乳化液泵站',
        '印尼、独联体、南非、印度等海外大型煤矿开采项目直供',
      ],
    },
    specs: [
      { property: { en: 'Standard Grades', zh: '主力执行型号' }, method: 'MT 76-2011', value: 'HFAS 10-5 / 15-5 / 20-5' },
      { property: { en: 'Recommended Dilution Ratio', zh: '推荐配比浓度' }, method: '—', value: '5% Concentrate in Water' },
      { property: { en: 'pH of 5% Diluted Solution', zh: '5% 稀释液 pH 值' }, method: 'MT 76', value: '8.0–9.5' },
      { property: { en: 'Anti-Rust Test (Cast Iron / Steel)', zh: '防锈性试验' }, method: 'MT 76', value: 'Pass (Zero Rust)' },
      { property: { en: 'Rubber Compatibility (Volume Change)', zh: '密封材料相容性' }, method: 'MT 76', value: '≤ 5% Volume Swell' },
    ],
    hasTds: true,
  },

  // Category 7: Metalworking Fluids & Release Agents (2)
  {
    slug: 'cnc-cutting-stamping-metalworking-fluid',
    image: '/images/products/cnc-cutting-stamping-metalworking-fluid.webp',
    sku: 'ZSHE-MW-CUT/STP',
    category: 'metalworking-release',
    industries: ['metalworking'],
    name: {
      en: 'Full-Synthetic CNC Cutting Fluid, Stamping & Cold-Heading Oil',
      zh: '全合成 CNC 切削液、冲压拉伸油与低烟冷镦成型油系列',
    },
    shortTitle: {
      en: 'Metalworking & Forming Fluids',
      zh: '切削液与冲压冷镦油',
    },
    tagline: {
      en: 'Cooling, chip flushing & EP tool protection · Plus CNC Slideway Oil (ISO VG 32/46/68)',
      zh: '冷却排屑护刀具、防锈不发臭 · 同步配套 32#/46#/68# 数控机床导轨油',
    },
    summary: {
      en: 'A coordinated metalworking fluid package engineered for precision machining and metal forming: full-synthetic biostable CNC cutting fluid, extreme-pressure stamping/drawing oil, low-smoke cold-heading fastener oil, and stick-slip-free hydraulic slideway oil.',
      zh: '面向精密机加工与紧固件成型工厂的一站式金属加工液体系：包含长寿命防锈全合成 CNC 切削液、极压冲压拉伸油、低烟散热紧固件冷镦油及抗爬行 32#/46#/68# 数控机床导轨油。',
    },
    gradeBadges: ['CNC Cutting', 'Stamping & Cold Heading', 'Slideway VG 32–68'],
    tempRange: '5°C to 80°C (Process)',
    standards: ['ISO 6743-7 MAF / MHF', 'Nitrite-Free Formulation'],
    packaging: ['18L / 20L Pail', '200L Steel / HDPE Drum', '1000L IBC Tote'],
    containerStyle: 'pail-20',
    benefits: {
      en: [
        'Full-synthetic cutting fluid delivers fast cooling, rapid tramp-oil rejection, and long sump life without rancid odor.',
        'EP stamping and cold-heading oils prevent die galling and surface scratching on stainless steel and carbon steel fasteners.',
        'Multi-purpose slideway oil eliminates table stick-slip chatter on precision CNC guides.',
        'Nitrite-free and operator-friendly formulations suitable for modern export machining plants.',
      ],
      zh: [
        '全合成切削液冷却排屑快、抗杂油能力强、防锈期长且不易变质发臭。',
        '冲压拉伸与冷镦油极压润滑性能出色，大幅降低不锈钢/碳钢模具拉毛与废品率，低油烟更环保。',
        '配套多用途液压导轨油有效消除机床低速爬行与颤振，提升加工光洁度。',
        '不含亚硝酸盐等有害物质，对操作人员皮肤友好、易于后道清洗。',
      ],
    },
    applications: {
      en: [
        'CNC turning, milling, drilling, and surface grinding of steel, cast iron, and aluminum',
        'High-speed fastener cold heading, sheet-metal deep drawing, and progressive stamping',
        'CNC machine tool slideways and welding anti-spatter protection',
      ],
      zh: [
        '碳钢、铸铁、铝合金的 CNC 车削、铣削、钻孔与平面磨削',
        '紧固件高速冷镦成型、钣金深冲压拉伸及连续冲裁工艺',
        '数控机床精密导轨润滑（同步配套焊接防飞溅剂）',
      ],
    },
    specs: [
      { property: { en: 'Cutting Fluid Dilution (Refractometer)', zh: '切削液推荐兑水浓度' }, method: '—', value: '3–8 % (Grinding to Heavy Cut)' },
      { property: { en: 'pH of 5% Cutting Solution', zh: '5% 切削液 pH 值' }, method: 'ASTM E70', value: '8.8–9.5' },
      { property: { en: 'Forming Oil Viscosity @ 40°C', zh: '冲压/冷镦油粘度 (40℃)' }, method: 'ASTM D445', value: '15–68 mm²/s (Grade Matched)' },
      { property: { en: 'Slideway Oil Grades', zh: '配套导轨油等级' }, method: 'ISO 3448', value: 'ISO VG 32 / 46 / 68' },
    ],
    hasTds: true,
  },
  {
    slug: 'industrial-mold-release-rust-preventive',
    image: '/images/products/industrial-mold-release-rust-preventive.webp',
    sku: 'ZSHE-RL-RP',
    category: 'metalworking-release',
    industries: ['metalworking', 'marine-heavy-machinery'],
    name: {
      en: 'Industrial Mold Release Agents (Tire & Rubber) & Dewatering Rust Preventive Oil',
      zh: '轮胎硫化/工业脱模剂 & 致密油膜工业防锈油',
    },
    shortTitle: {
      en: 'Mold Release & Rust Preventive',
      zh: '工业脱模剂与防锈油',
    },
    tagline: {
      en: 'Water-based & solvent-based release formulas · Plus ocean-transit dewatering rust preventive oil',
      zh: '水性/溶剂型可调稀释率脱模体系 · 同步配套海运级隔绝水汽工业防锈油',
    },
    summary: {
      en: 'Specialized process fluids covering water-based and solvent-based mold release agents for tire vulcanization and industrial molding — paired with fast-dewatering thin-film rust preventive oils built to protect machined metal components during humid ocean container transit.',
      zh: '覆盖轮胎硫化及工业模压工艺专用的水性/溶剂型脱模剂（成膜均匀、排气顺畅、延长模具寿命），并配套高致密油膜脱水防锈油，专门应对精密金属工件在跨洋海运高湿盐雾环境下的长效防锈封存。',
    },
    gradeBadges: ['Water / Solvent Release', 'Ocean-Transit Anti-Rust', 'Custom Dilution'],
    tempRange: 'Up to 220°C (Mold Surface)',
    standards: ['Customizable Dilution Ratio', 'Salt-Spray & Humidity Tested'],
    packaging: ['18L / 20L Pail', '200L Steel / HDPE Drum', '1000L IBC Tote'],
    containerStyle: 'pail-20',
    benefits: {
      en: [
        'Forms a uniform micro-thin release film that improves air venting, surface finish, and lowers tire/part reject rates.',
        'Tailorable dilution ratios compatible with automated spray nozzles and manual application.',
        'Dewatering rust preventive oil displaces machining moisture immediately and leaves a tight protective barrier.',
        'Protects exported steel parts, bearings, and hardware against humid ocean shipping corrosion.',
      ],
      zh: [
        '在模具表面形成均匀细腻隔离膜，显著改善脱模排气效果与成品外观良率。',
        '支持按客户产线工艺与喷涂设备量身定制稀释比例，水性/溶剂型任选。',
        '工业防锈油具备快速脱水排湿能力，形成致密防锈油膜隔绝水汽与盐雾。',
        '专为金属加工出口件跨洋海运及长期仓储提供可靠防锈保障。',
      ],
    },
    applications: {
      en: [
        'Tire vulcanization curing presses, rubber molding, and industrial composite molding',
        'Water-soluble stamping release paste for heavy metal forming',
        'Inter-process and ocean-shipment rust prevention for bearings, shafts, gears, and machined parts',
      ],
      zh: [
        '轮胎硫化机模具、橡胶制品及工业复合材料模压脱模',
        '重型金属冲压水溶性脱模膏工艺',
        '轴承、轴类、齿轮及出口精密机加工件的工序间与海运封存防锈',
      ],
    },
    specs: [
      { property: { en: 'Release Agent Systems', zh: '脱模剂可选体系' }, method: '—', value: 'Water-Based / Solvent-Based / Paste' },
      { property: { en: 'Rust Preventive Film Type', zh: '防锈油膜形态' }, method: 'SH/T 0692', value: 'Ultra-Thin Dewatering Barrier' },
      { property: { en: 'Humidity Cabinet Protection', zh: '湿热防锈防护周期' }, method: 'GB/T 2361', value: '6–12+ Months (Indoor / Packed)' },
      { property: { en: 'Application Methods', zh: '施用方式' }, method: '—', value: 'Spray / Dip / Brush' },
    ],
    hasTds: true,
  },
];
