export type Lang = 'zh' | 'en';

export interface BiText {
  zh: string;
  en: string;
}

export interface EvidenceLink {
  label: BiText;
  url: string;
  meta: BiText;
}

export interface LightboxAsset {
  src: string;
  title: string;
  caption: string;
  fallbackTag: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface MetricItem {
  value: BiText;
  label: BiText;
  detail: BiText;
  attribution?: BiText;
}

export interface JdAlignmentItem {
  index: string;
  relatedCaseId: string;
  jdDimension: BiText;
  headline: BiText;
  summaryZh: string;
  summaryEn: string;
  proofPoints: BiText[];
  deliverables: BiText;
  evidenceLinks: EvidenceLink[];
}

export type CampaignCategory = 'all' | 'launch' | 'execution' | 'brand';

export interface CampaignGalleryItem {
  src: string;
  label: BiText;
  fallbackTag: string;
}

export interface FrictionFixRow {
  issue: BiText;
  gapFound: BiText;
  actionTaken: BiText;
}

export interface CampaignStudy {
  id: string;
  index: string;
  category: Exclude<CampaignCategory, 'all'>;
  categoryLabel: BiText;
  brandLine: BiText;
  title: BiText;
  enSubtitle: string;
  oneLineOutcome: BiText;
  coverImage: string;
  coverFallbackTag: string;
  gallery: CampaignGalleryItem[];
  challenge: BiText;
  actions: BiText[];
  outcomes: BiText[];
  frictionFixes?: FrictionFixRow[];
  deliverables: BiText;
  attributionNote?: BiText;
  evidenceLinks: EvidenceLink[];
}

export interface ScreeningVideoItem {
  id: string;
  category: BiText;
  brand: BiText;
  title: BiText;
  role: BiText;
  summary: BiText;
  resolutionSpec: string;
  coverUrl: string;
  mp4Url: string;
  externalUrl?: string;
  externalLabel?: BiText;
}

export interface ScreeningPosterItem {
  id: string;
  series: BiText;
  title: BiText;
  note: BiText;
  imageUrl: string;
}

export interface ScreeningWebItem {
  id: string;
  tag: BiText;
  title: BiText;
  description: BiText;
  imageUrl: string;
  linkUrl: string;
}

export interface ExtendedHardwareSku {
  name: BiText;
  line: BiText;
  highlight: BiText;
  image: string;
  surfaceTone?: 'light' | 'dark';
  evidenceUrl: string;
}

export interface CareerRole {
  index: string;
  period: string;
  company: BiText;
  companyNote: BiText;
  role: BiText;
  kpiLine: BiText;
  summary: BiText;
  keywords: BiText;
  responsibilities: {
    heading: BiText;
    detail: BiText;
  }[];
  outcomes: BiText[];
  evidenceLinks?: EvidenceLink[];
}

export interface ServedBrandItem {
  id: string;
  name: string;
  en: string;
  sector: BiText;
  roleNote: BiText;
  spotlight: BiText;
  logo: string;
}

export interface SkillGroup {
  index: string;
  title: BiText;
  subtitle: BiText;
  items: BiText[];
}

export interface ArchiveEntry {
  title: BiText;
  scope: BiText;
  countNote: BiText;
  url: string;
  previewImage: string;
  imagePosition?: 'top' | 'center';
}

export const PORTFOLIO_BASE = 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora';

export const PORTFOLIO_URLS = {
  home: `${PORTFOLIO_BASE}/`,
  productPlanning: `${PORTFOLIO_BASE}/projects/product-planning/`,
  jointPromotion: `${PORTFOLIO_BASE}/projects/joint-promotion/`,
  marketingStrategy: `${PORTFOLIO_BASE}/projects/marketing-strategy/`,
  ipMarketing: `${PORTFOLIO_BASE}/projects/ip-marketing/`,
  brandWebsite: `${PORTFOLIO_BASE}/projects/brand-website/`,
  posterCollection: `${PORTFOLIO_BASE}/projects/ecommerce-collection/`,
  productDetails: `${PORTFOLIO_BASE}/projects/product-details/`,
  videoTvc: `${PORTFOLIO_BASE}/projects/video-tvc/`,
  visualStandards: `${PORTFOLIO_BASE}/projects/visual-standards/`,
};

export const UI_COPY = {
  brandName: {
    zh: 'Aurora · 黄友情',
    en: 'Aurora Huang',
  },
  nav: {
    alignment: { zh: '核心能力', en: 'Capabilities' },
    campaigns: { zh: '代表战役', en: 'Campaigns' },
    screening: { zh: '影视视觉', en: 'Screening' },
    career: { zh: '履历档案', en: 'Experience' },
    cta: { zh: '预约面谈', en: 'Contact' },
  },
  hero: {
    targetKicker: {
      zh: '消费科技品牌创意与整合营销 · 常驻上海',
      en: 'Brand Creative & Integrated Marketing · Shanghai',
    },
    headline: {
      zh: '把硬核产品技术，转译为全球一致、可验证回报的旗舰创意。',
      en: 'Turning hardware engineering into global flagship creatives with measurable ROI.',
    },
    lead: {
      zh: '8 年+ 品牌创意与内容制作实战，5.5 年深耕消费科技与智能硬件市场策划。累计主导 11 款 S 级旗舰新品，贯通卖点定义、全套视觉（KV / TVC / 官网）与海内外双线上市落地。',
      en: '8+ years in brand storytelling and integrated campaigns, including 5.5 years leading smart hardware GTM across 11 S-tier global launches—from messaging and hero visuals to measurable conversion ROI.',
    },
    executiveSummaryEn:
      '8+ Yrs Brand & Creative · 5.5 Yrs Consumer Tech GTM · 11 S-Tier Launches · 3M+ RMB SKU Budget · +269.85% JD Conversion Lift · 10+ Vendors · AI Native',
    primaryCta: {
      zh: '核心能力与代表战绩',
      en: 'Capabilities & Track Record',
    },
    secondaryCta: {
      zh: '查看视觉作品集',
      en: 'View Visual Portfolio',
    },
    portraitCaption: {
      zh: '黄友情 Aurora · 南昌大学（211）广告学学士 · 2018–2026',
      en: 'Aurora Huang · B.A. Advertising, Nanchang Univ. (211) · 2018–2026',
    },
    portraitQuickNote: {
      zh: '支持页面内直接播放 7 支高清 TVC、放大检视大画幅商业 KV 与完整战役复盘，亦可随时跳转完整作品集。',
      en: 'Play 7 HD TVCs, inspect hero KVs, and review full launch breakdowns inline, with direct links to the complete portfolio.',
    },
  },
  sections: {
    screeningKicker: {
      zh: '01. 影视与视觉展映厅',
      en: '01. Visual & Film Screening Room',
    },
    screeningTitle: {
      zh: '7 支高清商业影片、旗舰视觉 KV 与 4K 官网实录',
      en: '7 HD Commercial Films, Flagship KVs & 4K Official Web Hub',
    },
    screeningSubtitle: {
      zh: '站内直接播放成片、点击大图全屏审视。',
      en: 'Stream full HD films and inspect hero KVs directly inline.',
    },
    alignmentKicker: {
      zh: '02. 核心能力矩阵',
      en: '02. Core Capabilities',
    },
    alignmentTitle: {
      zh: '从卖点定义、全球视觉制作到商业 ROI 闭环的四维能力',
      en: 'Four Core Pillars: From Positioning & Global Production to Audited ROI',
    },
    alignmentSubtitle: {
      zh: '一屏速览核心能力模型；展开可查阅具体交付标准与量化实证。',
      en: 'Executive model at a glance—expand any pillar for delivery standards and proof.',
    },
    campaignsKicker: {
      zh: '03. 代表战役与量化战果',
      en: '03. Flagship Launch Campaigns',
    },
    campaignsTitle: {
      zh: '4 组代表战役：从全球视觉定调到高 ROI 转化增长',
      en: 'Four Flagship Campaigns: From Global Visual Direction to Conversion ROI',
    },
    campaignsSubtitle: {
      zh: '默认精简呈现核心战果与交付物，点击展开完整策略拆解、摩擦对照与物料图集。',
      en: 'Scannable overview by default—expand any campaign for full strategy, friction tables, and plates.',
    },
    extendedSkuHeading: {
      zh: '更多智能硬件上市版图（国内 / 海外）',
      en: 'Additional Smart Hardware Launches (Domestic & Overseas)',
    },
    careerKicker: {
      zh: '04. 职业履历与专业底盘',
      en: '04. Experience & Creative Craft',
    },
    careerTitle: {
      zh: '8 年+ 跨界深耕：4A 影视制作底盘 × 智能硬件 GTM 主理 × AI 原生工作流',
      en: '8+ Years: 4A Film Craft × Smart Hardware GTM Lead × AI-Native Workflow',
    },
    careerSubtitle: {
      zh: '点击任意时间轴展开详细职责与阶段业绩成果。',
      en: 'Select any role on the timeline to expand responsibilities and key outcomes.',
    },
    contactKicker: {
      zh: '05. 预约面谈与联系方式',
      en: '05. Direct Contact & Inquiry',
    },
    contactTitle: {
      zh: '期待与您进一步交流合作与机会',
      en: 'Let’s Connect on Brand & Creative Opportunities',
    },
    contactSubtitle: {
      zh: '常驻上海，支持线上与现场深入交流，可一键复制联系方式或直接发信。',
      en: 'Based in Shanghai. Available for virtual or onsite portfolio walkthroughs.',
    },
  },
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: { zh: '11 款 · 300万+', en: '11 SKUs · 3M+' },
    label: { zh: 'S 级新品 · 单品预算', en: 'S-Tier SKUs · Peak Budget' },
    detail: {
      zh: '统筹 10+ 外部供应商，覆盖安防、养宠与车载影像',
      en: '10+ external studios across security, pet tech & imaging',
    },
  },
  {
    value: { zh: '+269.85%', en: '+269.85%' },
    label: { zh: 'A810 Pro 京东转化跃升', en: 'A810 Pro JD Conversion Lift' },
    detail: {
      zh: '京东 5.03%（+269.85%）、天猫 +115.63%、跳出 -18.20%',
      en: 'JD 5.03% (+269.85%), Tmall +115.63%, bounce -18.20%',
    },
  },
  {
    value: { zh: '6,000万+ PV', en: '60M+ PV' },
    label: { zh: '旗舰影像跨界声量', en: 'Co-Branded Imaging Reach' },
    detail: {
      zh: 'A810《南疆行》6,000万+ · M800《云南》400万+ PV',
      en: 'A810 Xinjiang (60M+) & M800 Yunnan (4M+) + SEA/EU OOH',
    },
  },
  {
    value: { zh: '52 / 1,000+ / 17', en: '52 / 1,000+ / 17' },
    label: { zh: '策划案 · 视觉物料 · 精选成片', en: 'Decks · Visuals · Curated Films' },
    detail: {
      zh: '含 30+ 4A 比稿提案、103 张精选海报与 12 套商详',
      en: '30+ 4A pitches, 103 hero posters & 12 CN/EN PDPs',
    },
  },
];

export const HERO_VISUALS = {
  portrait: `${PORTFOLIO_BASE}/images/aurora-portrait.jpg`,
  featuredTiles: [
    {
      src: '/assets/aistudio/image_2bdee610.png',
      title: { zh: '小米智能门铃 4 Pro', en: 'Xiaomi Smart Doorbell 4 Pro' },
      tag: { zh: '超清双摄 · 1.3× 预算双发', en: 'Dual-Cam · 1.3x Budget Twin Launch' },
      url: PORTFOLIO_URLS.productPlanning,
    },
    {
      src: '/assets/aistudio/image_2017c109.png',
      title: { zh: '70mai A810 4K 旗舰', en: '70mai A810 4K Flagship' },
      tag: { zh: '6,000万+ PV · 京东转化 +269.85%', en: '60M+ PV · +269.85% JD Lift' },
      url: PORTFOLIO_URLS.jointPromotion,
    },
    {
      src: `${PORTFOLIO_BASE}/projects/poster-showcase/22-X800-行车记录仪.webp`,
      title: { zh: '70mai X800 工业质感', en: '70mai X800 Industrial KV' },
      tag: { zh: '暗调精密光影 · 全球大屏美学', en: 'Flagship Dark Industrial Visuals' },
      url: PORTFOLIO_URLS.posterCollection,
    },
  ],
};

export const JD_ALIGNMENT_ITEMS: JdAlignmentItem[] = [
  {
    index: '01',
    relatedCaseId: '70mai-a810-m800',
    jdDimension: {
      zh: '全球上市视觉体系 · 全品类统一创意交付',
      en: 'Global Launch Visual Systems · Full-Portfolio Delivery',
    },
    headline: {
      zh: '覆盖 ID 渲染、KV、TVC、功能/外观片、图赏与海外 OOH 的统一视觉交付',
      en: 'Unified Launch Kits: ID Renders, Hero KVs, TVCs, Feature Films, PDPs & Overseas OOH',
    },
    summaryZh:
      '在小米/米家与 70mai 双品牌体系下主导 11 款 S 级旗舰及常规线新品全套上市视觉；既能把控 4K 光学旗舰发布会巨幕影棚与东南亚/欧洲干道大牌的全球统一格调，也能精准切分高低档位差异化视觉。',
    summaryEn:
      'Owned complete launch visual systems across 11 S-tier flagships and core lineup SKUs under Xiaomi, Mijia, and 70mai brand rules—extending from 3D ID renders, hero KVs, TVCs, and bilingual PDPs to Southeast Asia and Europe outdoor billboards.',
    proofPoints: [
      {
        zh: '全球大画幅视觉协同：统筹 2023.05 A810「影像至上，索见不凡」巨幕发布会视觉，并负责东南亚/欧洲干道大牌、公交车身与多比例户外大屏适配验收。',
        en: 'Global Visual Consistency: Directed A810 flagship launch visual language and adapted multi-ratio outdoor billboards & transit media across Southeast Asia and Europe.',
      },
      {
        zh: '全形态物料交付库：累计产出 52 份核心策划案、1,000+ 视觉素材（103 张精选大画幅海报）、17 支精选 TVC/功能片、12 套中英电商详情与 4K 品牌官网。',
        en: 'Complete Asset Portfolio: 52 launch decks, 1,000+ graphics (103 featured posters), 17 curated TVCs/feature films, 12 CN/EN PDP systems, and official 4K web hub.',
      },
      {
        zh: '系列视觉规范治理：制定 12 章节年度品牌战略总纲与 CIS 识别体系，沉淀品牌十大印记与跨部门审校模板，确保多品类长期视觉一致。',
        en: 'Visual Standards Governance: Authored 12-chapter brand architecture & CIS guide ensuring consistent identity across security, pet tech, and imaging lines.',
      },
    ],
    deliverables: {
      zh: 'ID 爆炸图/渲染 · 宣发 KV（103 张） · TVC/外观/功能视频（17 支） · 东南亚/欧洲 OOH · 中英详情 · CIS 规范',
      en: 'ID Renders · Hero KVs (103) · TVC/Feature Films (17) · SEA/EU OOH · CN/EN PDPs · CIS Standards',
    },
    evidenceLinks: [
      {
        label: { zh: '站内直看 7 支高清视频', en: 'Open Inline Screening Room' },
        url: '#screening',
        meta: { zh: '站内直播', en: 'Inline' },
      },
      {
        label: { zh: '平面海报库（103 张）', en: 'Poster Archive (103)' },
        url: PORTFOLIO_URLS.posterCollection,
        meta: { zh: '原作品集', en: 'Portfolio' },
      },
      {
        label: { zh: '70mai 4K 官网', en: '70mai 4K Site' },
        url: PORTFOLIO_URLS.brandWebsite,
        meta: { zh: '官网阵地', en: 'Web Hub' },
      },
    ],
  },
  {
    index: '02',
    relatedCaseId: '70mai-a810-m800',
    jdDimension: {
      zh: '策略→创意→视觉全流程 · 流程优化与商业 ROI 增长',
      en: 'End-to-End Creative Workflow Optimization & Audited ROI Lift',
    },
    headline: {
      zh: '用六维复盘与模块复用打破创意返工：驱动 A810 Pro 京东转化 +269.85%、1.3× 预算双发',
      en: 'Audited ROI Optimization: +269.85% JD Conversion Lift on A810 Pro & 1.3x Budget Twin Launches',
    },
    summaryZh:
      '拒绝“发出去就结束”的创意交付：建立「能演示 vs 能承诺」红线复盘机制、Meltwater 在线舆情月度监测与 3D 模块化复用标准，直接把策略优化转化为可量化的电商转化率提升与制作成本节流。',
    summaryEn:
      'Closed the creative-to-commercial loop via 6-dimension post-launch diagnostics, Meltwater media tracking, and modular 3D asset reuse—translating directly into verified conversion gains and leaner production budgets.',
    proofPoints: [
      {
        zh: '转化 ROI 硬核实证（A810 Pro 对比 M800 首月）：定位 3 处详情页验证摩擦并重构首屏实拍对比与透明规格卡，拉动京东转化率达 5.03%（+269.85%）、天猫转化率 2.76%（+115.63%）、跳出率降至 49.16%（-18.20%）。',
        en: 'Conversion ROI Proof (A810 Pro vs. M800 Launch Month): Fixed 3 verification friction points, lifting JD conversion to 5.03% (+269.85%), Tmall to 2.76% (+115.63%), and cutting bounce rate -18.20%.',
      },
      {
        zh: '制作流程降本提效（门铃 4 / 4 Pro）：通过模块化光影场景与 3D 镜头分层复用，仅用单品 1.3× 预算完成双旗舰全套视觉、详情、视频与包材并行交付。',
        en: 'Production Efficiency (Doorbell 4 / 4 Pro): Modular lighting and 3D render reuse delivered full twin-flagship creative kits on 1.3x single-SKU budget.',
      },
      {
        zh: '监测与零现金杠杆闭环：采购并落地 Meltwater 舆情监测（月度声量/情感/媒体层级归因），并操盘携程会员日以 2 万元产品置换 320 家京沪门店广告机及全端权益。',
        en: 'Attribution & Leverage: Deployed Meltwater monthly SOV/sentiment tracking; bartered 20K RMB product stock for 320 Ctrip Beijing/Shanghai store screens + full-app rights.',
      },
    ],
    deliverables: {
      zh: 'A810 六维交叉复盘 · 3D 模块化复用规范 · Meltwater 声量监测体系 · 携程资源置换模型',
      en: 'A810 6-Dim Post-Mortem · Modular 3D Reuse SOP · Meltwater Attribution · Barter ROI Model',
    },
    evidenceLinks: [
      {
        label: { zh: 'A810 完整 GTM 研判与复盘', en: 'A810 GTM & Post-Mortem' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '复盘原案', en: 'GTM Proof' },
      },
      {
        label: { zh: '全年策略与风控机制', en: 'Annual Strategy & Risk' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: '体系规范', en: 'Governance' },
      },
    ],
  },
  {
    index: '03',
    relatedCaseId: 'xiaomi-bw500',
    jdDimension: {
      zh: '跨部门 DRI 拉通 · 头部供应商整合与高压确定性交付',
      en: 'Cross-Functional DRI & Multi-Vendor Crisis Governance',
    },
    headline: {
      zh: '单 SKU 操盘预算 300 万+、统筹 10+ 外部供应商，高压并发下建立熔断换商机制',
      en: '3M+ RMB Single-SKU Budget & 10+ External Vendors Managed with Circuit-Breaker Failover',
    },
    summaryZh:
      '长期作为单一责任接口（DRI）拉通小米产品项目组、综管部、宣发部、大市场部、产研、采购法务/BGC 审核及 10+ 外部创意/拍摄/3D 制作方，在提前 1 个月压期、4 款新品并发与供应商质量红灯下稳态破局。',
    summaryEn:
      'Acted as single-point DRI bridging Xiaomi product groups, marketing, R&D, BGC compliance, and 10+ external studios—sustaining zero-slip delivery across 4 concurrent launches and rapid vendor failover.',
    proofPoints: [
      {
        zh: 'BW500 全球双线熔断换商：中途接盘且 4 品并发、上市前移 1 个月；发现原供应商材质渲染不达标后果断直连小米项目组启动战略一级供应商熔断替换，国内天猫众筹与海外 Global 双线一次过审。',
        en: 'BW500 Global Failover: Inherited mid-cycle amid 4 concurrent SKUs and a 1-month pull-in; triggered strategic Tier-1 vendor replacement and aligned directly with Xiaomi reviewers for first-pass CN & Global sign-off.',
      },
      {
        zh: '门铃 4/4 Pro W1–W8 极限压期：上市窗口整体前移 1 个月并额外承接包材高清印刷素材，通过前置注入专项视觉人力与周级里程碑卡位守住众筹大盘。',
        en: 'Doorbell 4/4 Pro W1–W8 Crunch: Front-loaded packaging specialists and weekly milestone gates to absorb a 1-month launch pull-in.',
      },
      {
        zh: '米家宠物双品跨春节守线：3 个月跨停工期冲刺，拉通小米云端 PM、初代老品代工厂与客服，以 4 维定价算账模型与“碗上黄金俯拍”破局低价白牌竞争。',
        en: 'Mijia Pet CNY Sprint: Bridged Xiaomi PMs, OEM factory, and support across Lunar New Year shutdowns with 4-factor margin modeling.',
      },
    ],
    deliverables: {
      zh: 'W1–W8 跨团队排期甘特 · 供应商熔断替换预案 · 10+ 供应商 brief/验收标准 · 跨端协同规范',
      en: 'W1–W8 Master Gantt · Vendor Failover Playbook · 10+ Studio QA Standards · Cross-Team SOP',
    },
    evidenceLinks: [
      {
        label: { zh: '门铃 4/4Pro 与 BW500 案卷', en: 'Doorbell & BW500 Dossiers' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '12 款硬件', en: '12 SKUs' },
      },
      {
        label: { zh: '组织协同与审校规范', en: 'Cross-Team Workflow SOP' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: '协同机制', en: 'Workflow' },
      },
    ],
  },
  {
    index: '04',
    relatedCaseId: '70mai-brand-ecosystem',
    jdDimension: {
      zh: '高阶提案底盘 · 跨境视觉协同与 AI 原生新工具转化',
      en: 'Executive Pitch Rigor, Overseas Alignment & AI-Native Prototyping',
    },
    headline: {
      zh: '30+ 4A 明星/B2B 现场比稿底盘 × AI 原生三步工作流（天级交付活原型与视觉预演）',
      en: '30+ 4A Pitch Wins Combined with a 3-Step AI Creative & Vibe-Coding Workflow',
    },
    summaryZh:
      '兼具 4A 面向大客户现场比稿的提案说服力（顺丰苏炳添、德业海清、西门子、联合利华）与甲方高阶复盘视野；已将 Claude/ChatGPT/Gemini、AI 图像视频预演及 Codex/Vibe Coding 沉淀为日常提效工作流。',
    summaryEn:
      'Pairs agency-honed pitch persuasion (SF Express, Siemens, Unilever, Deye) with hands-on AI production fluency—using LLMs, AI visual pre-viz, and Vibe Coding to cut creative alignment cycles from weeks to days.',
    proofPoints: [
      {
        zh: 'AI 策略拆解与主张压测：混用 Claude / ChatGPT / Gemini 加速研报速读、评价区卡点聚类与多版本核心卖点压力测试。',
        en: 'AI Strategy Stress-Testing: Uses Claude, ChatGPT & Gemini for rapid research synthesis, review clustering, and multi-angle messaging tests.',
      },
      {
        zh: 'AI 图像/视频前置预演：在正式拍摄与打样前直出户外大屏氛围图、文创概念图与 TVC 分镜关键帧，显著降低与供应商/导演的沟通折损。',
        en: 'AI Visual Pre-Viz: Generates OOH moodboards, merch concepts, and TVC keyframes prior to shoots/sampling to eliminate agency misinterpretation.',
      },
      {
        zh: 'Vibe Coding 天级活原型 + 海外物料实操：用 Codex/Vibe Coding 天级落地可交互策略原型；具备 BW400 Pro Global、BW500 Global、A800SE 海外版及英文详情实操。',
        en: 'Rapid Vibe Coding & Global SKUs: Ships interactive HTML prototypes in days; delivered BW400 Pro Global, BW500 Global, A800SE Overseas & EN PDPs.',
      },
    ],
    deliverables: {
      zh: '4A 明星/To B 提案脚本 · 海外版视觉与英文详情 · AI 预演分镜与 Vibe Coding 活原型',
      en: '4A Pitch Scripts · Overseas Kits & EN PDPs · AI Pre-Viz Keyframes & Live Prototypes',
    },
    evidenceLinks: [
      {
        label: { zh: '中英电商详情 3D 展示', en: 'CN & EN 3D PDPs' },
        url: PORTFOLIO_URLS.productDetails,
        meta: { zh: '含英文详情', en: 'EN PDP' },
      },
      {
        label: { zh: '17 支 TVC 与 4A 影片库', en: '17 TVCs & 4A Films' },
        url: PORTFOLIO_URLS.videoTvc,
        meta: { zh: '含顺丰/德业', en: 'SF & Deye' },
      },
    ],
  },
];

export const CAMPAIGN_STUDIES: CampaignStudy[] = [
  {
    id: '70mai-a810-m800',
    index: '01',
    category: 'brand',
    categoryLabel: { zh: '旗舰影像事件 · 全球视觉与 ROI 翻倍', en: 'Flagship Imaging · Global OOH & ROI Lift' },
    brandLine: { zh: '70mai 旗舰车载影像 · A810 / A810 Pro & M800', en: '70mai Flagship Imaging · A810 / A810 Pro & M800' },
    title: {
      zh: '6,000万+ PV 跨界影像破圈，六维复盘拉动 A810 Pro 首月京东转化 +269.85%',
      en: '60M+ PV Co-Branded Imaging Event & Post-Mortem Iteration Driving +269.85% JD Conversion Lift',
    },
    enSubtitle: 'Optical Launch Studio · SEA/Europe OOH · 6,000km Proof · Audited Conversion ROI',
    oneLineOutcome: {
      zh: 'A810 摄影合作 6,000万+ PV、M800《云南》400万+ PV；复盘落地 A810 Pro 首月京东转化 5.03%（+269.85%）、天猫 2.76%（+115.63%）',
      en: '60M+ PV (A810) & 4M+ PV (M800); A810 Pro redesign lifted JD conversion to 5.03% (+269.85%) & Tmall to 2.76% (+115.63%)',
    },
    coverImage: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-a810.webp`,
    coverFallbackTag: '70mai A810 & M800',
    gallery: [
      {
        src: '/assets/aistudio/image_2017c109.png',
        label: { zh: '70mai A810 车内实景旗舰主图', en: '70mai A810 In-Car Flagship Visual' },
        fallbackTag: 'A810 In-Car Hero',
      },
      {
        src: '/assets/aistudio/a810-photography-cropped.webp',
        label: { zh: 'A810 × 中关村在线《南疆行》6,000km 实测', en: 'A810 × ZOL 6,000km Southern Xinjiang' },
        fallbackTag: 'A810 Southern Xinjiang',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/joint-promotion/yunnan-journey.preview.webp`,
        label: { zh: 'M800 × 数字尾巴《云南色彩之旅》', en: 'M800 × DGtle Yunnan Color Journey' },
        fallbackTag: 'M800 Yunnan',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/joint-promotion/photo-fair-footage.preview.webp`,
        label: { zh: '影像上海艺术博览会实拍展陈合作', en: 'Photofairs Shanghai Exhibition Footage' },
        fallbackTag: 'Photofairs Shanghai',
      },
    ],
    challenge: {
      zh: '4K 成为行车记录仪行业通用词，纯参数堆砌无法支撑 700–1,000 元旗舰溢价；同时首代上市中发现路测原片藏在网盘难以 5 秒验证、海外 PCWorld 评测指出双录预期差、以及双口径报价混杂导致售前流失。',
      en: 'Commoditized "4K" specs couldn’t justify flagship pricing; initial launch also exposed 3 conversion frictions—cloud-drive raw footage friction, dual-cam expectation gaps flagged by PCWorld, and confusing SKU pricing.',
    },
    actions: [
      {
        zh: '旗舰发布会与海外大画幅统一视觉：2023.05 围绕「影像至上，索见不凡」光学标定巨幕影棚首发索尼 IMX678 + STARVIS 2，并协同东南亚/欧洲干道大牌与公交车身统一大画幅上刊标准。',
        en: 'Flagship Launch & Global OOH Alignment: Anchored the 2023.05 optical-studio launch around Sony IMX678 and standardized multi-ratio OOH/transit visuals across Southeast Asia and Europe.',
      },
      {
        zh: '艺术背书与 6,000km 实证破圈：联合纪实摄影师陈荣辉定调审美、对接影像上海艺术博览会与国家地理，携手 ZOL《南疆行》与数字尾巴 M800《云南色彩之旅》以真实原片建立高端 4K 信任。',
        en: 'Artistic Authority & 6,000km Proof: Partnered with photographer Chen Ronghui, Photofairs Shanghai, ZOL, and DGtle to turn real road footage into viral cultural storytelling.',
      },
      {
        zh: '严守「能演示 vs 能承诺」反哺 A810 Pro 改版：逐条核对官网、商详与海外实测，将高能短切片直接嵌入卖点旁、透明标注前 4K 后 1080P 规格边界，并用统一「场景+配件+总价」卡缩短决策链路。',
        en: 'Post-Mortem Conversion Redesign: Embedded short night-comparison clips beside claims, transparently labeled 4K/1080P dual-cam specs, and unified all-in bundle pricing on A810 Pro.',
      },
    ],
    frictionFixes: [
      {
        issue: { zh: '证据验证摩擦', en: 'Proof Friction' },
        gapFound: {
          zh: '6,000km 原片放网盘外链，高意向用户 5 秒内无法验证夜视画质',
          en: '6,000km raw files hidden in cloud links; buyers couldn’t verify night clarity in 5s',
        },
        actionTaken: {
          zh: '卖点旁直接嵌入高能对比短切片并标注拍摄照度/车速条件',
          en: 'Embedded short side-by-side clips directly beside claims with test conditions',
        },
      },
      {
        issue: { zh: '双录预期落差', en: 'Dual-Cam Expectation' },
        gapFound: {
          zh: '海外 PCWorld 实测指出前 4K + 后 1080P 夜间对比存在预期差',
          en: 'PCWorld review flagged expectation gap between 4K front & 1080P rear night clarity',
        },
        actionTaken: {
          zh: '同屏呈现前后摄同场景实拍并透明标注规格边界，换取低退货与高口碑',
          en: 'Displayed side-by-side front/rear footage with transparent specs to reduce returns',
        },
      },
      {
        issue: { zh: '价格与 SKU 混杂', en: 'SKU & Pricing Clarity' },
        gapFound: {
          zh: '首发 848 元与预售 699 元双口径并存，配件与总价门槛未在一屏说清',
          en: 'Split 848/699 RMB launch quotes obscured rear-cam & hardwire kit total cost',
        },
        actionTaken: {
          zh: '重构「可实现场景 + 必需配件 + 透明总价」对照卡，直接拉升转化',
          en: 'Built unified "scenario + required kit + total price" cards, lifting conversion',
        },
      },
    ],
    outcomes: [
      {
        zh: 'A810 摄影跨界合作产出 6,000 万+ PV，M800《云南色彩之旅》产出超 400 万 PV（项目复盘数据）。',
        en: '60M+ PV for A810 photography collaboration & 4M+ PV for M800 Yunnan Journey (project post-mortem).',
      },
      {
        zh: '复盘落地 A810 Pro 详情页改版首月（对比 M800）：京东转化率 5.03%（+269.85%）、天猫转化率 2.76%（+115.63%）、跳出率 49.16%（-18.20%）。',
        en: 'A810 Pro launch-month PDP redesign (vs. M800): JD conversion 5.03% (+269.85%), Tmall 2.76% (+115.63%), bounce rate 49.16% (-18.20%).',
      },
    ],
    deliverables: {
      zh: '发布会巨幕视觉 · 东南亚/欧洲 OOH · A810 六维交叉复盘 · 6,000km 路测样片 · 《南疆行》/《云南》专题 · A810 Pro 改版商详',
      en: 'Launch Keynotes · SEA/EU OOH · 6-Dim Post-Mortem · 6,000km Footage · Co-Branded Films · Redesigned PDPs',
    },
    attributionNote: {
      zh: '数据说明：6,000 万+ / 400 万+ PV 为项目复盘数据；+269.85% / +115.63% 为 A810 Pro 详情页改版首月对比 M800 实测数据。',
      en: 'Data note: 60M+/4M+ PV from project post-mortems; +269.85%/+115.63% reflect A810 Pro launch-month PDP vs. M800.',
    },
    evidenceLinks: [
      {
        label: { zh: '查看联合宣发完整案卷', en: 'Open Joint Promotion Proof' },
        url: PORTFOLIO_URLS.jointPromotion,
        meta: { zh: '南疆行 & 云南', en: 'Campaigns' },
      },
      {
        label: { zh: '查看 A810 GTM 六维复盘', en: 'Open A810 GTM Review' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '策略复盘', en: 'Post-Mortem' },
      },
      {
        label: { zh: '站内直看 M800 / A810 影片', en: 'Watch Films Inline' },
        url: '#screening',
        meta: { zh: '展映厅', en: 'Screening' },
      },
    ],
  },
  {
    id: 'xiaomi-doorbell-4',
    index: '02',
    category: 'launch',
    categoryLabel: { zh: '重点新品上市 · 资产复用提效', en: 'Flagship Launch · Asset Reuse' },
    brandLine: { zh: '小米智能安防 · 小米智能门铃 4 / 4 Pro', en: 'Xiaomi Smart Security · Smart Doorbell 4 / 4 Pro' },
    title: {
      zh: '1.3× 旧款预算抢跑双旗舰：模块化 3D 复用应对上市前移 1 个月与全套包材交付',
      en: 'Twin-Flagship Launch on 1.3x Budget: Modular 3D Reuse Under a 1-Month Pull-In',
    },
    enSubtitle: 'Twin-SKU Ladder · W1–W8 Milestone Control · Modular 3D Reuse · Packaging QA',
    oneLineOutcome: {
      zh: '仅用单品 1.3× 预算提前 1 个月完成双机全套视觉、详情、视频、包材与众筹达人矩阵上线',
      en: 'Delivered complete twin-flagship creative, PDP, video, packaging & KOL kits 1 month early on 1.3x single-SKU budget',
    },
    coverImage: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-doorbell.webp`,
    coverFallbackTag: 'Xiaomi Doorbell 4 / 4 Pro',
    gallery: [
      {
        src: '/assets/aistudio/image_2bdee610.png',
        label: { zh: '小米智能门铃 4 Pro 超清双摄主 KV', en: 'Xiaomi Doorbell 4 Pro Hero KV' },
        fallbackTag: 'Doorbell 4 Pro KV',
      },
      {
        src: '/assets/aistudio/image_64cb76c8.png',
        label: { zh: '小米智能门铃 4 Pro 一图看懂宣发海报', en: 'Xiaomi Doorbell 4 Pro Launch Spec Poster' },
        fallbackTag: 'Doorbell 4 Pro Poster',
      },
      {
        src: `${PORTFOLIO_BASE}/images/visual-xiaomi-doorbell-4.webp`,
        label: { zh: '姊妹款小米智能门铃 4 普及版视觉', en: 'Sister Model: Xiaomi Doorbell 4 Visual' },
        fallbackTag: 'Doorbell 4 Visual',
      },
    ],
    challenge: {
      zh: '姊妹双生款价格带相邻极易内部互搏，全系仅获旧款 1.3× 预算；大盘商业策略变动使上市窗口整体前移约 1 个月，同时额外承接海量包材印刷高清素材与工艺协同。',
      en: 'Adjacent-tier sister models risked cannibalization on a tight 1.3x single-SKU budget while facing a sudden 1-month launch pull-in plus full print packaging deliverables.',
    },
    actions: [
      {
        zh: '5 秒阶梯卖点切割：明确门铃 4「入门看门前」与 4 Pro「门前 + 地面快递死角 500 万双摄全覆盖」差异化表达，无缝赋能主图、详情与众筹种草。',
        en: '5-Second Tier Differentiation: Split Doorbell 4 (entry porch view) vs. 4 Pro (5MP dual-cam covering doorway + ground parcel blind spots) across all touchpoints.',
      },
      {
        zh: '模块化光影与 3D 镜头复用：建立「双 SKU 资产分层复用机制」，共享核心底座光影与场景资产，将双机制作成本严控在单品 1.3× 以内。',
        en: 'Modular 3D Asset Reuse: Shared core lighting rigs and scene geometry between both SKUs to cap combined production cost at 1.3x legacy spend.',
      },
      {
        zh: 'W1–W8 跨团队卡位与包材前置兜底：重构筹备、预热蓄水与众筹发售甘特节拍，前置投入专项视觉人力对接印刷工艺与包材打样。',
        en: 'W1–W8 Gantt & Packaging Front-Loading: Embedded print/packaging specialists early to hit the accelerated crowdfunding milestone with zero rework.',
      },
    ],
    outcomes: [
      {
        zh: '提前 1 个月按红线高质量交付双款全套上市视觉、电商自营详情、社媒矩阵与包材素材，预算严控在单品 1.3× 以内。',
        en: 'Hit the 1-month accelerated launch date across all visual, PDP, social, and packaging assets within 1.3x single-model budget.',
      },
      {
        zh: '门铃 4 / 4 Pro 上市后稳居细分品类热卖榜前列，沉淀可复用的双子星错位上市 SOP。',
        en: 'Lineup ranked among category bestsellers and established a reusable twin-SKU launch playbook.',
      },
    ],
    deliverables: {
      zh: '双款卖点差异矩阵 · W1–W8 甘特排期 · 3D 复用渲染与自营详情 · 11 张系列海报 · 包材高清工艺素材',
      en: 'SKU Differentiation Matrix · W1–W8 Gantt · Modular 3D & PDPs · 11 Posters · Print Packaging Art',
    },
    evidenceLinks: [
      {
        label: { zh: '查看门铃 4/4Pro GTM 全案', en: 'Open Doorbell GTM Case' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: 'GTM 产品策划', en: 'Product Planning' },
      },
      {
        label: { zh: '查看门铃系列海报（11 张）', en: 'View Doorbell Posters' },
        url: PORTFOLIO_URLS.posterCollection,
        meta: { zh: '平面海报库', en: 'Poster Archive' },
      },
    ],
  },
  {
    id: 'xiaomi-bw500',
    index: '03',
    category: 'execution',
    categoryLabel: { zh: '全球双线 PM · 供应商熔断风控', en: 'Global Dual-Track · Vendor Failover' },
    brandLine: { zh: '小米智能安防 · 室外摄像机 BW500 / BW400 Pro（国内 / Global）', en: 'Xiaomi Smart Security · Outdoor Camera BW500 / BW400 Pro (CN & Global)' },
    title: {
      zh: '4 品并发中途接盘：启动战略供应商熔断替换，守住国内与 Global 同步验收',
      en: 'Mid-Cycle Rescue Amid 4 Concurrent SKUs: Strategic Vendor Failover for CN & Global Sign-Off',
    },
    enSubtitle: '4-SKU Concurrency · Circuit-Breaker Vendor Switch · Direct Xiaomi Audit Alignment',
    oneLineOutcome: {
      zh: '果断熔断低效供应商并直连小米审核端，提前 1 个月压期下实现国内天猫众筹与海外 Global 一次过审',
      en: 'Triggered Tier-1 vendor failover and aligned directly with Xiaomi audit leads for first-pass CN & Global sign-off',
    },
    coverImage: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-bw500.webp`,
    coverFallbackTag: 'Xiaomi BW500 Global',
    gallery: [
      {
        src: '/assets/aistudio/image_5eec116c.png',
        label: { zh: '小米室外摄像机 BW500 详情页头图', en: 'Xiaomi Outdoor Camera BW500 PDP Hero' },
        fallbackTag: 'BW500 PDP Hero',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-bw400.webp`,
        label: { zh: '同系列海外款 BW400 Pro Global 视觉协同', en: 'Sister Overseas SKU: BW400 Pro Global' },
        fallbackTag: 'BW400 Pro Global',
      },
    ],
    challenge: {
      zh: '项目推进中途临时接盘，同期 4 款新品并发（含 X800）；上市窗口提前约 1 个月且须同步交付国内天猫众筹与海外 Global 物料包；原供应商材质渲染质量亮红灯，导致小米品牌审核受阻。',
      en: 'Inherited mid-flight alongside 4 concurrent launches with a 1-month pull-in and dual CN/Global kits; incumbent studio’s flawed material rendering triggered a Xiaomi brand-audit red light.',
    },
    actions: [
      {
        zh: '风险前置上报与多线带宽分流：第一时间向管理层透明拆解 4 品并发瓶颈与审核卡点，重排核心视觉资源优先级。',
        en: 'Rapid Escalation & Load Balancing: Surfaced concurrency bottlenecks immediately to leadership and reallocated senior design bandwidth.',
      },
      {
        zh: '直连小米项目组对齐审核红线：跳过中间传话层，直接核清材质质感、户外光影规范及海内外版本差异标准。',
        en: 'Direct Brand-Audit Alignment: Connected directly with Xiaomi project leads to lock material fidelity and CN/Global compliance specs.',
      },
      {
        zh: '触发高优先级供应商熔断替换预案：果断止损原低效制作方，紧急切换战略一级供应商并高密度跟进修订与验收。',
        en: 'Circuit-Breaker Vendor Switch: Terminated low-output studio iterations, onboarded a strategic Tier-1 vendor, and drove rapid QA to completion.',
      },
    ],
    outcomes: [
      {
        zh: '新供应商高质量完成材质渲染修订并一次通过小米严苛审核，按提前后的上市窗口同步交付国内与 Global 双线物料。',
        en: 'Passed Xiaomi’s strict brand visual audit on the first resubmission and delivered both CN and Global launch kits on schedule.',
      },
      {
        zh: '同步护航其余并发新品（含 X800）零连锁延期，沉淀「高优先级项目供应商熔断替换预案」长期用于 10+ 供应商管理。',
        en: 'Prevented cascading delays across concurrent SKUs and institutionalized a vendor circuit-breaker protocol across 10+ agencies.',
      },
    ],
    deliverables: {
      zh: 'BW500 国内/Global 双线渲染与主视觉 · 众筹详情与视频 · BW400 Pro 海外版协同 · 供应商熔断替换预案',
      en: 'BW500 CN/Global Renders & KVs · Crowdfunding PDPs/Videos · BW400 Pro Global · Vendor Failover SOP',
    },
    evidenceLinks: [
      {
        label: { zh: '查看 BW500 / BW400 Pro 案例', en: 'Open BW500 / BW400 Pro Case' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: 'GTM 产品策划', en: 'Product Planning' },
      },
      {
        label: { zh: '查看电商详情 3D 展示', en: 'Open 3D PDP Showcase' },
        url: PORTFOLIO_URLS.productDetails,
        meta: { zh: '中英详情佐证', en: 'PDP Proof' },
      },
    ],
  },
  {
    id: '70mai-brand-ecosystem',
    index: '04',
    category: 'brand',
    categoryLabel: { zh: '品牌总纲 · 4K 官网 · IP 与跨界杠杆', en: 'Brand CIS · 4K Web · IP & Barter ROI' },
    brandLine: { zh: '70mai 全年战略 / 4K 官网 / MaiX IP / 携程与半马跨界', en: '70mai Annual CIS / 4K Website / MaiX IP / Ctrip & Marathon' },
    title: {
      zh: '12 章节品牌总纲、行业首个 4K 实拍官网、MaiX IP 与零现金置换 320 家门店',
      en: '12-Chapter Brand CIS, First 4K Official Hub, MaiX Brand IP & Zero-Cash 320-Store Barter',
    },
    enSubtitle: '3-Tier CIS · 17 Retail Nodes · Meltwater Attribution · 20K-to-320-Store Leverage',
    oneLineOutcome: {
      zh: '体系化沉淀品牌资产：12 章节 CIS 总纲、17 场节点、首个 4K 官网、MaiX IP、Meltwater 舆情闭环及 2 万换 320 家门店置换模型',
      en: 'Built enduring brand equity: 12-chapter CIS, 17 retail nodes, 4K hub, MaiX IP, Meltwater tracking & 20K-for-320-store barter model',
    },
    coverImage: `${PORTFOLIO_BASE}/projects/ip-marketing/character-linework.webp`,
    coverFallbackTag: '70mai Brand Strategy',
    gallery: [
      {
        src: `${PORTFOLIO_BASE}/projects/marketing-strategy/brand-events.preview.webp`,
        label: { zh: '全年四大脉冲事件与 17 场节点总纲', en: '4 Annual Pulse Events & 17 Retail Nodes' },
        fallbackTag: 'Annual Strategy',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/brand-website/images/homepage.preview.webp`,
        label: { zh: '70mai 国内官网 0–1 重构与 4K 影像平台', en: '70mai Official Website & 4K Imaging Hub' },
        fallbackTag: 'Official Website',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/ip-marketing/animation-still.preview.webp`,
        label: { zh: '企业 IP MaiX 迈克斯 3D 与动画短片落地', en: 'MaiX Brand IP 3D & Animated Short' },
        fallbackTag: 'MaiX IP',
      },
      {
        src: `${PORTFOLIO_BASE}/projects/marketing-strategy/workflow.preview.webp`,
        label: { zh: '市场、设计与电商跨部门审校协同规范', en: 'Cross-Team Briefing & QA Workflow SOP' },
        fallbackTag: 'Workflow SOP',
      },
    ],
    challenge: {
      zh: '消费电子生态链品牌迈向独立高端认知时，常面临三端定位割裂、跨部门视觉审校缺标准、以及媒介预算紧张下难以撬动线下高频触点的挑战。',
      en: 'Scaling an ecosystem hardware maker into an independent brand required unifying consumer/channel/ecosystem identity, standardizing cross-team QA, and unlocking offline visibility without paid media budgets.',
    },
    actions: [
      {
        zh: '12 章节战略总纲与 Meltwater 监测闭环：统一消费/渠道/生态三端定位与 CIS 规范，落地 4 大脉冲事件与 17 场三级配资节点；采购落地 Meltwater 监测平台按月归因声量、情感与媒体层级。',
        en: '12-Chapter CIS & Meltwater Loop: Unified 3-tier positioning, 4 annual pulse events, 17 tiered retail nodes, and monthly Meltwater SOV/sentiment attribution.',
      },
      {
        zh: '0–1 建设国内官网 4K 平台与 MaiX IP：重构官网架构并首创无修 4K 实拍验证平台；主导星际小熊 MaiX 2D/3D 规范、定制版产品、动画短片及三阶段快闪/周边运营。',
        en: '4K Official Hub & MaiX IP: Launched the industry’s first raw 4K proof web hub and developed the MaiX character IP across 3D assets, animated film, and merch.',
      },
      {
        zh: '高杠杆跨界置换与体育赛事植入：以 2 万元产品（零媒介现金）置换携程会员日「首席合作品牌」全端权益 + 北京 120 家/上海 200 家共 320 家门店广告机；同步落地 70 迈 × 上海半程马拉松医疗急救骑行队官方用车合作。',
        en: 'Zero-Cash Barter & Sports Activation: Traded 20K RMB product stock for Ctrip Member Day chief partner app rights + 320 Beijing/Shanghai store screens; landed 70mai × Shanghai Half Marathon medical-cycling partnership.',
      },
    ],
    outcomes: [
      {
        zh: '沉淀可复用的品牌十大印记、跨部门审校模板、4K 权威内容阵地与 Meltwater 量化监测闭环。',
        en: 'Institutionalized brand equity pillars, QA templates, an owned 4K media hub, and monthly Meltwater attribution.',
      },
      {
        zh: '跑通“产品换资源”平台级置换模型（2 万撬动 320 家门店 + ≥5 篇矩阵 + APP 冠名），为有限预算下扩圈提供可复制范式。',
        en: 'Validated a repeatable zero-cash partnership model turning 20K RMB hardware into 320 offline store screens and full-app takeovers.',
      },
    ],
    deliverables: {
      zh: '12 章节战略与 CIS 手册 · 70mai 4K 官网 · MaiX IP 与短片 · Meltwater 监测体系 · 携程 320 门店置换与半马合作',
      en: '12-Chapter CIS · 70mai 4K Site · MaiX IP & Film · Meltwater Tracking · Ctrip 320-Store Barter',
    },
    evidenceLinks: [
      {
        label: { zh: '市场传播策略全案', en: 'Marketing Strategy Case' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: 'CIS 与协同规范', en: 'CIS & SOP' },
      },
      {
        label: { zh: '70mai 品牌官网案例', en: '70mai Brand Website' },
        url: PORTFOLIO_URLS.brandWebsite,
        meta: { zh: '官网与 4K 平台', en: '4K Hub' },
      },
      {
        label: { zh: 'MaiX IP 营销与短片', en: 'MaiX IP Marketing' },
        url: PORTFOLIO_URLS.ipMarketing,
        meta: { zh: 'IP 资产运营', en: 'Brand IP' },
      },
    ],
  },
];

export const SCREENING_VIDEOS: ScreeningVideoItem[] = [
  {
    id: 'a810-plus-tvc',
    category: { zh: '旗舰产品功能片 TVC', en: 'Flagship Feature Film TVC' },
    brand: { zh: '70mai A810 Plus', en: '70mai A810 Plus' },
    title: {
      zh: 'A810 Plus 夜间停车安防场景片',
      en: 'A810 Plus Night Parking Surveillance Film',
    },
    role: { zh: '痛点脚本策划 · 夜间画质实拍监制', en: 'Pain-Point Scripting · Night Shoot Supervision' },
    summary: {
      zh: '直击暗光停车剐蹭焦虑，以高辨识度 1080p 夜间实拍交付“看得清车牌”的确定性产品价值。',
      en: 'Targets low-light parking anxiety with crisp 1080p night footage proving clear license-plate legibility.',
    },
    resolutionSpec: '1080p Full HD',
    coverUrl: `${PORTFOLIO_BASE}/projects/video-tvc/curated/1-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/product-planning/A810-Plus-TVC-1080p.mp4`,
  },
  {
    id: 'x800-super4k',
    category: { zh: '外观与硬核科技视效片', en: 'Design & Tech CGI Film' },
    brand: { zh: '70mai X800', en: '70mai X800' },
    title: {
      zh: 'X800 超级 4K 光影与结构科技片',
      en: 'X800 Super 4K Optics & Hardware Tech Film',
    },
    role: { zh: '技术卖点转译 · 视效监制', en: 'Tech Narrative Translation · VFX Supervision' },
    summary: {
      zh: '将传感器与高帧率 4K 规格视觉化转译为电影级精密光影质感，贴合消费电子旗舰外观/功能片标准。',
      en: 'Translates optical sensor engineering and high-frame 4K specs into precision hardware visuals.',
    },
    resolutionSpec: 'HD Master Stream',
    coverUrl: `${PORTFOLIO_BASE}/projects/video-tvc/curated/14-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/product-planning/x800-marketing/super-4k.mp4`,
  },
  {
    id: 'm800-yunnan',
    category: { zh: '媒体共创跨界专题片', en: 'Co-Branded Documentary Film' },
    brand: { zh: '70mai M800 × 数字尾巴', en: '70mai M800 × DGtle' },
    title: {
      zh: '70mai M800《云南色彩之旅》高清正片',
      en: '70mai M800 "Yunnan Color Journey" Film',
    },
    role: { zh: '专题创意策划 · 媒体联合统筹', en: 'Campaign Creative Lead · Media Co-Production' },
    summary: {
      zh: '跳出参数堆砌，以云南多地貌自然色彩实拍直证 4K 影像实力，复盘贡献超 400 万 PV。',
      en: 'Replaces dry specs with authentic Yunnan landscape cinematography, generating 4M+ PV (post-mortem).',
    },
    resolutionSpec: '1080p HD',
    coverUrl: `${PORTFOLIO_BASE}/projects/joint-promotion/yunnan-journey.preview.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/product-planning/m800-footage/yunnan-1080p.mp4`,
    externalUrl: 'https://www.bilibili.com/video/BV1Lz421X7rk/',
    externalLabel: { zh: 'B站 1080p 原画', en: 'Bilibili 1080p' },
  },
  {
    id: 'a810-chenronghui',
    category: { zh: '影像大师跨界态度片', en: 'Master Photographer Brand Film' },
    brand: { zh: '70mai A810 × 陈荣辉', en: '70mai A810 × Chen Ronghui' },
    title: {
      zh: '70mai A810 × 陈荣辉影像美学态度片',
      en: '70mai A810 × Photographer Chen Ronghui Film',
    },
    role: { zh: '大师合作策划 · 内容监制', en: 'Creator Partnership Lead · Content Supervision' },
    summary: {
      zh: '引入纪实摄影大师视角抬升硬件影像格调，配合《南疆行》长途路测，A810 摄影合作累计产出 6,000 万+ PV。',
      en: 'Elevated hardware imaging authority via documentary aesthetics; anchored A810’s 60M+ PV campaign.',
    },
    resolutionSpec: '720p HD Stream',
    coverUrl: `${PORTFOLIO_BASE}/projects/video-tvc/curated/4-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/product-planning/a810-marketing/a810-film.mp4`,
  },
  {
    id: 'sf-subingtian',
    category: { zh: '4A 体育明星 15s TVC', en: '4A Sports Celebrity 15s TVC' },
    brand: { zh: '顺丰同城 × 苏炳添', en: 'SF Intra-City × Su Bingtian' },
    title: {
      zh: '顺丰同城 × 苏炳添 15s 品牌 TVC',
      en: 'SF Intra-City × Su Bingtian 15s TVC',
    },
    role: { zh: '4A 创意策划 · 脚本深化 · 拍摄协同', en: '4A Creative Planning · Scripting · Shoot Coord' },
    summary: {
      zh: '以“速度具象化”精准绑定国民短跑名将，在 15 秒黄金传播窗口内建立极强记忆钩子。',
      en: 'Distilled speed into an unforgettable 15-second commercial hook featuring champion sprinter Su Bingtian.',
    },
    resolutionSpec: '1080p Full HD',
    coverUrl: `${PORTFOLIO_BASE}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/video-tvc/curated/sf-sprint.mp4`,
  },
  {
    id: 'deye-haiqing',
    category: { zh: '4A 国民明星竞标 TVC', en: '4A Celebrity Commercial TVC' },
    brand: { zh: '德业 Deye × 海清', en: 'Deye Appliances × Hai Qing' },
    title: {
      zh: '德业家电 × 海清品牌 TVC',
      en: 'Deye Home Appliances × Hai Qing TVC',
    },
    role: { zh: '4A 创意提案 · 影视脚本 · 制片协同', en: '4A Pitch Lead · Film Script · Production' },
    summary: {
      zh: '切入家庭真实湿度痛点，借国民演员亲和力构建居家信任，完成从现场比稿中标到成片落地。',
      en: 'Turned everyday household humidity pain points into a winning live pitch and national commercial.',
    },
    resolutionSpec: '720p HD Stream',
    coverUrl: `${PORTFOLIO_BASE}/projects/video-tvc/curated/deye-haiqing-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/video-tvc/curated/deye-haiqing.mp4`,
  },
  {
    id: 'maix-ip-film',
    category: { zh: '品牌 IP 动画短片', en: 'Brand IP Animated Short' },
    brand: { zh: '70mai · MaiX 迈克斯', en: '70mai · MaiX Character IP' },
    title: {
      zh: 'MaiX 迈克斯企业 IP 品牌动画短片',
      en: 'MaiX Brand IP Official Animated Film',
    },
    role: { zh: 'IP 设定策划 · 品牌动画监制', en: 'IP Strategy · Animation Supervision' },
    summary: {
      zh: '以星际小熊承载品牌性格，串联新品发布、定制硬件、社群互动与线下快闪记忆点。',
      en: 'Brought the MaiX brand mascot to life across launches, custom hardware editions, and community events.',
    },
    resolutionSpec: 'HD Original Stream',
    coverUrl: `${PORTFOLIO_BASE}/projects/ip-marketing/video-poster.webp`,
    mp4Url: `${PORTFOLIO_BASE}/projects/ip-marketing/maix.mp4`,
  },
];

export const SCREENING_POSTERS: ScreeningPosterItem[] = [
  {
    id: 'doorbell-4pro',
    series: { zh: '小米智能安防 · S 级旗舰', en: 'Xiaomi Security · S-Tier' },
    title: { zh: '小米智能门铃 4 Pro 超清双摄主视觉', en: 'Xiaomi Smart Doorbell 4 Pro Hero KV' },
    note: {
      zh: '1.3× 预算双机齐发 · 一眼看清“门前 + 地面快递”双摄差异化价值',
      en: '1.3x budget twin launch · Instant visual contrast of doorway + ground parcel dual cameras',
    },
    imageUrl: '/assets/aistudio/image_64cb76c8.png',
  },
  {
    id: 'a810-imx678',
    series: { zh: '70mai 4K 影像旗舰', en: '70mai 4K Imaging Flagship' },
    title: { zh: '70mai A810 · 4K 旗舰车内实景主视觉', en: '70mai A810 · 4K Flagship In-Car Hero KV' },
    note: {
      zh: '建筑感实拍构图与屏幕实录联动 · 直觉传达 4K 超清画质与车载安装质感',
      en: 'Architectural in-car photography pairing real screen playback with flagship industrial poise',
    },
    imageUrl: '/assets/aistudio/image_2017c109.png',
  },
  {
    id: 'x800-dark',
    series: { zh: '70mai 超级 4K 旗舰', en: '70mai Super 4K Flagship' },
    title: { zh: '70mai X800 · 暗调精密工业质感主视觉', en: '70mai X800 · Dark Industrial Hero KV' },
    note: {
      zh: '克制高阶暗调光影 · 适配海外大屏投放与发布会主 KV 审美水准',
      en: 'Restrained dark-mode hardware rendering built for global OOH and keynote screens',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/poster-showcase/22-X800-行车记录仪.webp`,
  },
  {
    id: 'm800-color',
    series: { zh: '70mai 色彩影像专题', en: '70mai Color Imaging' },
    title: { zh: '70mai M800 · 4K 旗舰色彩与细节张力', en: '70mai M800 · 4K Color & Detail KV' },
    note: {
      zh: '配合《云南色彩之旅》跨界事件，强化自然真实色彩记忆锚点',
      en: 'Aligned with Yunnan Color Journey to anchor true-to-life 4K color authority',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/poster-showcase/70mai-m800-01.webp`,
  },
  {
    id: 'a800se-global',
    series: { zh: '70mai 海外版视觉体系', en: '70mai Overseas Visual Kit' },
    title: { zh: '70mai A800SE（海外版）国际宣发主图', en: '70mai A800SE Global Launch Visual' },
    note: {
      zh: '面向海外多市场统一视觉规范输出 21 套本地化宣发海报',
      en: 'Part of a 21-poster global visual toolkit tailored for overseas channels',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/poster-showcase/70mai-a800se-01.webp`,
  },
  {
    id: 'fountain-2',
    series: { zh: '米家智能生活 · 情绪视觉', en: 'Mijia Smart Living' },
    title: { zh: '米家智能宠物饮水机 2 清爽家居实景海报', en: 'Mijia Smart Pet Fountain 2 Lifestyle KV' },
    note: {
      zh: '以克制洁净的居家光影化解白牌价格战，支撑小红书/抖音种草爆发',
      en: 'Clean architectural lifestyle photography breaking out of white-label price wars',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/poster-showcase/16-米家智能宠物饮水机-2.webp`,
  },
];

export const SCREENING_WEBSITES: ScreeningWebItem[] = [
  {
    id: 'web-home',
    tag: { zh: '官方中枢 0–1 重构', en: 'Official Hub 0–1 Rebuild' },
    title: { zh: '70mai 品牌国内官网首页与内容矩阵入口', en: '70mai Domestic Official Website & Entry Architecture' },
    description: {
      zh: '主导官网信息架构重构、核心品牌叙事、新品首发排期与开发联调验收，建立面向媒体、渠道与消费者的统一权威门户。',
      en: 'Directed IA architecture, brand storytelling, launch cadence, and dev QA for the unified official flagship portal.',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/brand-website/images/homepage.preview.webp`,
    linkUrl: PORTFOLIO_URLS.brandWebsite,
  },
  {
    id: 'web-4k',
    tag: { zh: '行业首创实证阵地', en: 'First-in-Category 4K Proof Hub' },
    title: { zh: 'X200 产品专题与行业首个 4K 无修实拍平台', en: 'X200 Feature Page & Raw 4K Real-Footage Hub' },
    description: {
      zh: '将夜间、逆光、高速等无修原片结构化沉淀在官方阵地，让专业媒体与极客用户 3 秒直接验证硬核光学实力。',
      en: 'Structured unedited night, HDR, and highway footage so tech media and enthusiasts can verify optical claims in 3 seconds.',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
    linkUrl: PORTFOLIO_URLS.brandWebsite,
  },
  {
    id: 'web-m800',
    tag: { zh: '事件 × 产品融合专题', en: 'Campaign × Product Integration' },
    title: { zh: 'M800 旗舰专题页与《云南色彩之旅》内容融合', en: 'M800 Flagship Page × Yunnan Journey Story' },
    description: {
      zh: '打通跨界影像事件与产品卖点页，把 IMX 传感器与夜视算法转化为沉浸式视觉叙事，拉升高端机型认知与转化效率。',
      en: 'Connected co-branded documentary storytelling directly with hardware specs to elevate flagship perception.',
    },
    imageUrl: `${PORTFOLIO_BASE}/projects/brand-website/images/m800.preview.webp`,
    linkUrl: PORTFOLIO_URLS.brandWebsite,
  },
];

export const EXTENDED_HARDWARE_SKUS: ExtendedHardwareSku[] = [
  {
    name: { zh: '米家智能宠物喂食器 2 可视版', en: 'Mijia Smart Pet Feeder 2 (Visual)' },
    line: { zh: '智能养宠 · 跨春节 3 个月守线', en: 'Smart Pet · 3-Mo CNY Sprint' },
    highlight: {
      zh: '放弃侧置镜头锁定“碗上黄金俯拍 0 盲区”视觉主张，前置锁死包材打样并打包“水粮全家桶”',
      en: 'Locked differentiated overhead bowl-cam ID, secured pre-CNY packaging & bundled food+water kits',
    },
    image: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-feeder.webp`,
    evidenceUrl: PORTFOLIO_URLS.productPlanning,
  },
  {
    name: { zh: '米家智能宠物饮水机 2', en: 'Mijia Smart Pet Fountain 2' },
    line: { zh: '智能养宠 · 含英文详情', en: 'Smart Pet · CN & EN PDP' },
    highlight: {
      zh: '搭建 BOM × 扣点 × ¥149 竞品锚点 × 毛利 4 维定价算账模型，联动小红书/抖音全链路首发',
      en: '4-factor BOM/margin pricing model vs. ¥149 rivals + full Xiaohongshu/Douyin launch',
    },
    image: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-fountain.webp`,
    evidenceUrl: PORTFOLIO_URLS.jointPromotion,
  },
  {
    name: { zh: '小米智能猫眼 2', en: 'Xiaomi Smart Peephole 2' },
    line: { zh: '智能安防', en: 'Smart Security' },
    highlight: {
      zh: '完整统筹门外场景主视觉、产品功能视频及手机/PC 双端 3D 电商详情体系',
      en: 'Full door-scene KVs, product video & mobile/desktop 3D e-commerce PDP architecture',
    },
    image: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-peephole.webp`,
    surfaceTone: 'light',
    evidenceUrl: PORTFOLIO_URLS.productDetails,
  },
  {
    name: { zh: '70mai X800 / A810 Plus / A800SE（海外）', en: '70mai X800 / A810 Plus / A800SE (Global)' },
    line: { zh: '车载影像 · 国内/海外', en: 'Auto Imaging · CN & Global' },
    highlight: {
      zh: '覆盖云台 360° 旗舰、4K 停车守护 TVC 及海外版 21 套本地化宣发海报体系',
      en: '360° gimbal flagship, 4K parking surveillance TVC & 21-asset overseas poster kit',
    },
    image: `${PORTFOLIO_BASE}/projects/product-planning/image-previews/cover-x800.webp`,
    evidenceUrl: PORTFOLIO_URLS.posterCollection,
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    index: '01',
    period: '2026.06 — 至今',
    company: { zh: '独立品牌顾问（AI 原生营销实践）', en: 'Independent Brand Advisor (AI-Native Marketing)' },
    companyNote: { zh: '策略研究 · 视觉预演 · 活原型', en: 'Strategy · Visual Pre-Viz · Prototyping' },
    role: { zh: '品牌事件策略与 AI 工作流顾问', en: 'Brand Strategy & AI Workflow Advisor' },
    kpiLine: {
      zh: 'AI 三步创意工作流沉淀 · Vibe Coding 天级活原型交付',
      en: '3-Step AI Creative Workflow · Same-Day Interactive Prototyping',
    },
    summary: {
      zh: '开展头部科技品牌发布与事件结构深度拆解、AI 视觉前置预演与交互式站点重构，跑通 AI 原生工作流在策略—创意—提案全链路的提效闭环。',
      en: 'Conducted flagship tech launch teardowns, AI visual pre-visualization, and interactive web prototyping—closing the loop from strategy to live demos in days.',
    },
    keywords: {
      zh: 'Claude / ChatGPT / Gemini 压测 · AI 图像视频预演 · Codex / Vibe Coding 活原型',
      en: 'LLM Strategy Stress-Tests · AI Image/Video Pre-Viz · Codex / Vibe Coding',
    },
    responsibilities: [
      {
        heading: { zh: 'AI 原生策略—视觉—原型闭环实践', en: 'AI-Native Strategy-to-Prototype Workflow' },
        detail: {
          zh: '建立“大模型策略压测 → AI 图像/视频大屏与分镜预演 → Vibe Coding 天级活原型”三步法，把原本需要数周沟通的创意构想快速做成可体验原型，大幅压缩评审与跨团队对齐周期。',
          en: 'Standardized a 3-step AI workflow (LLM stress-testing → AI storyboard/OOH pre-viz → Vibe Coding live prototypes) to accelerate creative reviews and cross-team alignment.',
        },
      },
    ],
    outcomes: [
      {
        zh: '独立交付多个品牌策略与消费科技发布交互原型，验证一线 AI 工具在品牌营销策划中的实战转化力。',
        en: 'Shipped interactive brand strategy & product launch web prototypes demonstrating rapid adoption of AI workflows.',
      },
    ],
  },
  {
    index: '02',
    period: '2020.11 — 2026.05',
    company: { zh: '七十迈数字科技有限公司', en: '70mai Digital Technology Co., Ltd.' },
    companyNote: { zh: '小米生态链 · 智能硬件（5.5 年）', en: 'Xiaomi Ecosystem · Smart Hardware (5.5 Yrs)' },
    role: { zh: '市场策划主管', en: 'Marketing Planning Supervisor' },
    kpiLine: {
      zh: '11 款 S 级新品 · 单 SKU 预算 300万+ · 10+ 供应商 · A810 Pro 京东转化 +269.85%',
      en: '11 S-Tier SKUs · 3M+ RMB Budget · 10+ Vendors · +269.85% JD Conversion Lift',
    },
    summary: {
      zh: '统筹小米、米家及 70mai 全球/国内新品上市传播、年度品牌战略、跨界影像大事件、海外 OOH 协同、Meltwater 舆情闭环与 4K 官网/企业 IP 资产建设。',
      en: 'Directed domestic and overseas launch communications, annual brand strategy, co-branded imaging events, overseas OOH, Meltwater attribution, and 4K web/IP equity across Xiaomi, Mijia, and 70mai.',
    },
    keywords: {
      zh: 'S 级全球双线 PM · 供应商熔断风控 · ROI 量化复盘 · 海外 OOH · 官网与 IP',
      en: 'S-Tier Global PM · Vendor Failover · Audited ROI · Overseas OOH · Web & IP',
    },
    responsibilities: [
      {
        heading: { zh: 'S 级全球双线上市 PM 与 10+ 供应商风控', en: 'S-Tier Global Dual-Track PM & 10+ Vendor Governance' },
        detail: {
          zh: '单 SKU 最高操盘预算 300 万+，统筹 10+ 家创意/拍摄/3D/媒体供应商；主导小米门铃 4/4 Pro（1.3× 预算提前 1 个月双发）、BW500 全球双线（熔断换商一次过审）、BW400 Pro 海外版及米家宠物双品等 11 款 S 级新品零延误上市。',
          en: 'Managed 3M+ RMB single-SKU budgets and 10+ external studios across 11 S-tier launches—including Doorbell 4/4 Pro (1.3x budget, 1 month early), BW500 CN+Global failover, BW400 Pro Global, and Mijia Pet Series.',
        },
      },
      {
        heading: { zh: '年度品牌总纲、海外大屏协同与跨界大事件', en: 'Annual Brand CIS, Overseas OOH & Flagship Events' },
        detail: {
          zh: '输出 12 章节年度品牌总纲与 CIS 规范，统筹 4 大脉冲事件与 17 场节点；协同东南亚/欧洲户外大牌视觉验收；主导 A810 × 陈荣辉《南疆行》、M800《云南色彩之旅》、携程 2 万换 320 家门店与上海半马合作。',
          en: 'Authored 12-chapter CIS & annual 4-event/17-node calendar; aligned SEA/Europe OOH visuals; led A810 & M800 co-creations, Ctrip 320-store barter, and Shanghai Half Marathon activation.',
        },
      },
      {
        heading: { zh: '量化转化复盘、Meltwater 监测与 4K 官网/IP', en: 'Conversion ROI, Meltwater Tracking & 4K Hub/IP' },
        detail: {
          zh: '通过 A810 六维复盘反哺 A810 Pro 详情页改版，首月拉动京东转化 +269.85%、天猫 +115.63%；采购落地 Meltwater 在线媒体监测月度复盘与什么值得买结案（年采 52.2 万）；0–1 孵化 MaiX IP 与国内首个 4K 实拍官网。',
          en: 'Drove +269.85% JD / +115.63% Tmall conversion lift via A810 Pro redesign; deployed Meltwater monthly SOV tracking & SMZDM review (522K RMB annual buy); built 70mai’s 4K hub and MaiX IP.',
        },
      },
    ],
    outcomes: [
      {
        zh: '主导 11 款 S 级新品零延误上市，输出 52 份核心策划案、1,000+ 视觉素材与 16+ 长视频；多款新品位居细分品类热卖榜第一。',
        en: '11 zero-slip S-tier launches, 52 decks, 1,000+ visuals & 16+ films; multiple #1 category bestsellers.',
      },
      {
        zh: 'A810 摄影合作产出 6,000 万+ PV、M800《云南》400 万+ PV；A810 Pro 首月京东转化 5.03%（+269.85%）、天猫 2.76%（+115.63%）、跳出率 -18.20%。',
        en: '60M+ PV (A810) & 4M+ PV (M800); A810 Pro launch-month JD conversion 5.03% (+269.85%) & Tmall 2.76% (+115.63%).',
      },
    ],
    evidenceLinks: [
      {
        label: { zh: 'GTM 产品策划（12 款）', en: 'GTM Planning (12)' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '产品案卷', en: 'SKUs' },
      },
      {
        label: { zh: '联合宣发专题', en: 'Joint Promo' },
        url: PORTFOLIO_URLS.jointPromotion,
        meta: { zh: '跨界事件', en: 'Campaigns' },
      },
    ],
  },
  {
    index: '03',
    period: '2019.09 — 2020.11',
    company: { zh: '顺动国际传媒', en: 'Shundong International Media' },
    companyNote: { zh: '4A 广告体系 · 品牌影视（1.2 年）', en: '4A Advertising · Commercial Film (1.2 Yrs)' },
    role: { zh: '创意策划', en: 'Creative Planner' },
    kpiLine: {
      zh: '30+ 跨行业比稿提案与 TVC 成片 · 明星跨界与 To B 精密叙事',
      en: '30+ Multi-Industry Pitches & TVCs · Celebrity & Precision B2B Films',
    },
    summary: {
      zh: '服务国民快消、体育/影视明星跨界与精密医疗/重工 B2B 大客户，主导比稿提案、脚本深化与导演/制片片场协同。',
      en: 'Conceived winning pitches and commercial TVCs across FMCG, sports/celebrity endorsements, and precision healthcare/industrial B2B leaders.',
    },
    keywords: {
      zh: '4A 现场竞标 · 明星 15s TVC · To B 医疗重工叙事 · 导演制片协同',
      en: '4A Live Pitching · 15s Celebrity TVCs · B2B Precision Films · Production',
    },
    responsibilities: [
      {
        heading: { zh: '国民明星 TVC 与精密 B2B 品牌影片', en: 'Celebrity Commercials & B2B Precision Films' },
        detail: {
          zh: '提出创意方向并参与现场竞标，中标后深化拍摄脚本并跟组协同导演与制片；横跨顺丰同城（苏炳添 15s）、德业（海清）、联合利华（力士/奥妙）及西门子超声仪器、中联重科、中远海运等大客户。',
          en: 'Developed concepts, pitched live tenders, and partnered with directors on set for SF Express (Su Bingtian), Deye (Hai Qing), Unilever (Lux/OMO), Siemens Ultrasound, Zoomlion, and COSCO.',
        },
      },
    ],
    outcomes: [
      {
        zh: '累计交付 30+ 创意项目与代表成片，夯实高阶广告审美、15 秒记忆钩子提炼与外部顶级制作团队管理能力。',
        en: 'Delivered 30+ commercial projects, building agency-grade taste, 15s hook craft, and tier-1 director/studio management fluency.',
      },
    ],
    evidenceLinks: [
      {
        label: { zh: '站内直看顺丰/德业 TVC', en: 'Watch SF & Deye Inline' },
        url: '#screening',
        meta: { zh: '展映厅', en: 'Screening' },
      },
    ],
  },
  {
    index: '04',
    period: '2018.03 — 2019.07',
    company: { zh: '凡拓数创', en: 'Frontop Digital Creative' },
    companyNote: { zh: 'A 股创业板上市 · 数字创意（1.4 年）', en: 'ChiNext Listed · Digital Creative (1.4 Yrs)' },
    role: { zh: '影视策划', en: 'Film & Video Planner' },
    kpiLine: {
      zh: '大型产业空间与文旅数字影片 · 三维视听与高层提案基石',
      en: 'Large-Scale 3D Digital Films · Executive Pitch Foundation',
    },
    summary: {
      zh: '为万科、中建、碧桂园、华侨城、港中旅等头部集团撰写数字影片策划方案、解说词与分镜脚本，协同导演把控三维视效与后期验收。',
      en: 'Authored film concepts, voiceovers, and 3D CGI storyboards for Vanke, CSCEC, Country Garden, OCT, and CTS from live pitch through post-production.',
    },
    keywords: {
      zh: '数字影片策划 · 三维分镜脚本 · 解说词文案 · 客户高层提案',
      en: 'Digital Film Strategy · 3D Storyboards · Voiceover Copy · Client Pitches',
    },
    responsibilities: [
      {
        heading: { zh: '头部集团数字影片全案与视效分镜', en: 'Enterprise Digital Films & CGI Storyboarding' },
        detail: {
          zh: '提炼大型产业与文旅项目卖点，独立完成策划文案与执行分镜脚本，代表项目包括万科杭州汽车小镇、上阳集团天禧时代、碧桂园宜兴梅林与港中旅温泉小镇。',
          en: 'Led proposals and execution storyboards for Vanke Hangzhou Auto Town, Shangyang Tianxi Era, Country Garden Yixing Meilin, and CTS Hot Spring Town.',
        },
      },
    ],
    outcomes: [
      {
        zh: '夯实三维视效脚本、空间镜头语言与面向政企大客户高层的现场提案表达能力。',
        en: 'Built deep fluency in 3D visual storytelling and executive client presentations.',
      },
    ],
  },
];

export const SERVED_BRANDS: ServedBrandItem[] = [
  {
    id: 'xiaomi',
    name: '小米 / 米家',
    en: 'Xiaomi / Mijia',
    sector: { zh: '消费科技生态', en: 'Consumer Tech Ecosystem' },
    roleNote: { zh: '11 款 S 级新品 GTM 主理', en: '11 S-Tier Hardware GTM' },
    spotlight: {
      zh: '主导智能门铃 4/4 Pro（1.3× 预算提前 1 个月双发）、室外摄像机 BW500 全球双线熔断换商及米家宠物喂食器/饮水机 2 等多款 S 级新品上市。',
      en: 'Directed Xiaomi Doorbell 4/4 Pro (1.3x budget twin launch), BW500 CN+Global vendor failover, and Mijia Smart Pet launches.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/xiaomi.webp`,
  },
  {
    id: '70mai',
    name: '70mai 七十迈',
    en: '70mai',
    sector: { zh: '智能车载影像', en: 'Smart Auto Imaging' },
    roleNote: { zh: '年度 CIS · 跨界事件 · 4K 官网', en: 'Annual CIS · Events · 4K Site' },
    spotlight: {
      zh: '统筹 12 章节年度品牌总纲、A810 摄影合作 6,000万+ PV、A810 Pro 首月京东转化 +269.85%、M800《云南》400万+ PV、东南亚/欧洲 OOH、MaiX IP 与 4K 官网。',
      en: 'Led 12-chapter CIS, A810 (60M+ PV), A810 Pro (+269.85% JD lift), M800 (4M+ PV), SEA/EU OOH, MaiX IP & official 4K hub.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/70mai.webp`,
  },
  {
    id: 'sf',
    name: '顺丰同城',
    en: 'SF Express',
    sector: { zh: '国民物流 · 体育跨界', en: 'Logistics · Sports Crossover' },
    roleNote: { zh: '苏炳添 15s 体育跨界 TVC', en: 'Su Bingtian 15s TVC' },
    spotlight: {
      zh: '参与顺丰同城 × 苏炳添 15s 体育跨界 TVC 创意脚本与拍摄协同，以极速视觉隐喻绑定国民短跑名将，实现短秒数心智破壁。',
      en: 'Crafted the SF Intra-City × Su Bingtian 15s commercial, pairing national sprinting icon with crisp speed visual hooks.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/sf.webp`,
  },
  {
    id: 'siemens',
    name: 'SIEMENS 西门子',
    en: 'Siemens',
    sector: { zh: '精密医疗 · To B', en: 'Precision Healthcare B2B' },
    roleNote: { zh: '超声仪器精密产品片', en: 'Ultrasound Product Film' },
    spotlight: {
      zh: '参与西门子超声仪器专业产品片创意脚本与三维分镜把控，精准转译精密医疗成像原理与 To B 商务信赖。',
      en: 'Scripted and storyboarded precision 3D medical imaging narratives for Siemens Ultrasound B2B product films.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/siemens.webp`,
  },
  {
    id: 'unilever',
    name: 'Unilever 联合利华',
    en: 'Unilever',
    sector: { zh: '全球日化快消', en: 'Global FMCG' },
    roleNote: { zh: '力士 / 奥妙 4A 创意', en: 'Lux / OMO 4A Creatives' },
    spotlight: {
      zh: '4A 时期服务力士「沉醉星河」与奥妙洗衣凝珠等国际快消创意提案与视觉脚本，打磨高阶消费品情感叙事。',
      en: 'Developed emotional brand narratives and commercial pitch scripts for Lux and OMO global FMCG campaigns.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/unilever.webp`,
  },
  {
    id: 'deye',
    name: 'Deye 德业',
    en: 'Deye',
    sector: { zh: '国民家电 · 影视跨界', en: 'Appliances · Celebrity TVC' },
    roleNote: { zh: '海清品牌 TVC 竞标', en: 'Hai Qing Brand TVC' },
    spotlight: {
      zh: '主导德业家电 × 海清品牌 TVC 现场竞标提案、脚本深化与拍摄协同，借国民演员亲和力夯实居家信任心智。',
      en: 'Led live pitch, script refinement, and shoot coordination for Deye × Hai Qing national appliance commercial.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/deye.webp`,
  },
  {
    id: 'zoomlion',
    name: '中联重科',
    en: 'Zoomlion',
    sector: { zh: '全球重工制造 · To B', en: 'Global Heavy Industry' },
    roleNote: { zh: '重工机械品牌宣传片', en: 'Industrial Brand Film' },
    spotlight: {
      zh: '操盘中联重科大型工程机械宣传片创意构思与视听脚本，以宏大工业美学呈现大国重器硬核制造实力。',
      en: 'Authored grand industrial-aesthetic scripts and film concepts showcasing Zoomlion’s engineering scale.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/zoomlion.webp`,
  },
  {
    id: 'cosco',
    name: '中远海运',
    en: 'COSCO',
    sector: { zh: '全球航运物流', en: 'Global Maritime Logistics' },
    roleNote: { zh: '全球航运 B2B 叙事', en: 'Global Shipping B2B Film' },
    spotlight: {
      zh: '参与中远海运大型企业品牌宣传片创意策划，围绕全球供应链可靠性构建高格局工业与航运品牌信赖。',
      en: 'Contributed corporate film strategy highlighting global maritime reliability for COSCO.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/cosco.webp`,
  },
  {
    id: 'rinnai',
    name: '林内',
    en: 'Rinnai',
    sector: { zh: '百年厨卫家电', en: 'Precision Kitchen Appliances' },
    roleNote: { zh: '厨卫家电创意提案', en: 'Appliance Pitch Scripts' },
    spotlight: {
      zh: '参与林内厨卫品牌创意比稿与生活化场景脚本撰写，兼顾精工品质感与国内家庭情感共鸣。',
      en: 'Created lifestyle-driven commercial pitches balancing precision craftsmanship with family warmth.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/rinnai.webp`,
  },
  {
    id: 'frontop',
    name: '万科 / 中建（凡拓期）',
    en: 'Vanke / CSCEC',
    sector: { zh: '产业文旅与空间影像', en: 'Urban & Cultural 3D Film' },
    roleNote: { zh: '大型三维与高层提案', en: '3D Digital Films & Pitches' },
    spotlight: {
      zh: '服务万科杭州汽车小镇、中建、碧桂园、华侨城与港中旅等大型空间数字影片策划、解说词与客户高层现场提案。',
      en: 'Produced narrative concepts, voiceovers, and 3D storyboards for Vanke, CSCEC, OCT, and CTS.',
    },
    logo: `${PORTFOLIO_BASE}/images/experience/frontop.webp`,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: { zh: 'GTM 策略与 ROI', en: 'GTM Strategy & ROI' },
    subtitle: { zh: '价值转译 · 转化归因', en: 'Positioning · Attribution' },
    items: [
      { zh: '参数向 5 秒卖点转译', en: 'Specs to 5s user hooks' },
      { zh: '六维转化摩擦复盘', en: '6-dim friction diagnostics' },
      { zh: 'Meltwater 月度声量监测', en: 'Meltwater SOV tracking' },
      { zh: 'BOM / 毛利四维定价', en: '4-factor margin modeling' },
    ],
  },
  {
    index: '02',
    title: { zh: '全球统一视觉交付', en: 'Global Visual Delivery' },
    subtitle: { zh: 'KV · TVC · OOH · 官网', en: 'KV · TVC · OOH · Web' },
    items: [
      { zh: 'ID 渲染与 103 张海报', en: 'ID renders & 103 KVs' },
      { zh: 'TVC 与外观/功能科技片', en: 'TVCs & feature films' },
      { zh: '东南亚/欧洲 OOH 验收', en: 'SEA/EU OOH visual QA' },
      { zh: 'CIS 规范与 4K 官网', en: 'CIS guide & 4K hub' },
    ],
  },
  {
    index: '03',
    title: { zh: '跨界破圈与置换杠杆', en: 'Cross-Industry & Barter' },
    subtitle: { zh: '艺术 · 体育 · 平台置换', en: 'Art · Sports · Barter' },
    items: [
      { zh: '科技媒体实测（6,000万+）', en: 'Media co-creations (60M+)' },
      { zh: '大师跨界与明星 15s TVC', en: 'Creators & 15s celeb TVCs' },
      { zh: '2 万换 320 家门店模型', en: '20K-for-320-store barter' },
      { zh: '半马赛事与 MaiX IP', en: 'Marathon & MaiX IP' },
    ],
  },
  {
    index: '04',
    title: { zh: 'S 级 PM 与供应商风控', en: 'S-Tier PM & Vendors' },
    subtitle: { zh: '300万+ · 10+ 供应商', en: '3M+ Budget · 10+ Studios' },
    items: [
      { zh: '产研/宣发/BGC 端到端 DRI', en: 'End-to-end cross-team DRI' },
      { zh: '10+ 外部制作方验收', en: '10+ studio brief & QA' },
      { zh: 'W1–W8 红线排期控制', en: 'W1–W8 crunch Gantt' },
      { zh: '供应商熔断替换预案', en: 'Tier-1 vendor failover' },
    ],
  },
  {
    index: '05',
    title: { zh: 'AI 原生创意工作流', en: 'AI-Native Workflow' },
    subtitle: { zh: '压测 · 预演 · 天级原型', en: 'Test · Pre-Viz · Prototype' },
    items: [
      { zh: 'Claude/GPT/Gemini 压测', en: 'LLM messaging stress-test' },
      { zh: 'AI 大屏与分镜前置预演', en: 'AI OOH & TVC pre-viz' },
      { zh: 'Vibe Coding 天级活原型', en: 'Same-day live prototypes' },
      { zh: 'AI 评价区卡点聚类', en: 'AI review clustering' },
    ],
  },
];

export const EDUCATION_INFO = {
  period: '2014.09 — 2018.06',
  school: { zh: '南昌大学（211）', en: 'Nanchang University (Project 211)' },
  degree: { zh: '广告学（传播学类） · 文学学士', en: 'B.A. in Advertising (Communication)' },
  gpa: { zh: 'GPA 3.6 / 4.0（专业前 10%）', en: 'GPA 3.6 / 4.0 (Top 10%)' },
  awards: {
    zh: '在校获近 16 项奖项与奖学金（其中国家级奖项 6 项） · 2018 届优秀毕业生',
    en: '~16 Scholarships & Honors (6 National-Level) · 2018 Outstanding Graduate',
  },
  courses: {
    zh: '整合营销传播 · 广告策划与媒介战略 · 影视与摄影美学 · 视觉传达与平面创意 · 广告文案写作',
    en: 'Integrated Marketing · Advertising & Media Strategy · Film & Photography Aesthetics · Visual Communication · Copywriting',
  },
};

export const EVIDENCE_ARCHIVE: ArchiveEntry[] = [
  {
    title: { zh: 'GTM 产品策划', en: 'GTM Product Planning' },
    scope: { zh: '门铃 4/4Pro、BW500、A810、M800、X800、宠物系列等 12 款硬件策划与复盘', en: '12 smart hardware launch cases & post-mortems' },
    countNote: { zh: '12 款产品案例', en: '12 Product Cases' },
    url: PORTFOLIO_URLS.productPlanning,
    previewImage: '/assets/aistudio/image_64cb76c8.png',
    imagePosition: 'top',
  },
  {
    title: { zh: '联合宣发专题', en: 'Co-Branded Campaigns' },
    scope: { zh: 'A810《南疆行》6,000万+ PV、M800《云南色彩之旅》400万+ PV 及影像上海艺博会', en: 'Southern Xinjiang (60M+ PV), Yunnan Journey (4M+ PV) & Photofairs Shanghai' },
    countNote: { zh: '媒体与社媒联动', en: 'Media & Social' },
    url: PORTFOLIO_URLS.jointPromotion,
    previewImage: `${PORTFOLIO_BASE}/projects/joint-promotion/yunnan-journey.preview.webp`,
  },
  {
    title: { zh: '市场传播策略', en: 'Marketing Strategy & CIS' },
    scope: { zh: '12 章节总纲、CIS 体系、4 大品牌事件、17 场电商节点、协同规范与风控复盘', en: '12-chapter CIS, 4 annual events, 17 retail nodes & QA workflow' },
    countNote: { zh: '全年策略总纲', en: 'Annual Framework' },
    url: PORTFOLIO_URLS.marketingStrategy,
    previewImage: `${PORTFOLIO_BASE}/projects/marketing-strategy/workflow.preview.webp`,
  },
  {
    title: { zh: '平面海报视觉', en: 'Posters & Hero KVs' },
    scope: { zh: '智能安防、智能养宠与车载影像（含 A800SE 海外版）全系列商业视觉', en: 'Security, pet tech & automotive imaging KV posters' },
    countNote: { zh: '103 张精选海报', en: '103 Posters' },
    url: PORTFOLIO_URLS.posterCollection,
    previewImage: `${PORTFOLIO_BASE}/images/visual-poster-cover.webp`,
  },
  {
    title: { zh: '视频 TVC 精选', en: 'Video & TVC Reel' },
    scope: { zh: 'A810 Plus、顺丰苏炳添、德业海清、米家、M800/X800 等商业片与产品视频', en: 'Hardware launch films & 4A commercial TVCs' },
    countNote: { zh: '17 支视频成片', en: '17 Curated Films' },
    url: PORTFOLIO_URLS.videoTvc,
    previewImage: `${PORTFOLIO_BASE}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
  },
  {
    title: { zh: '电商详情 3D 预览', en: '3D E-Commerce PDPs' },
    scope: { zh: '手机端与 PC 端产品详情长图策划（含米家宠物饮水机 2 英文详情）', en: 'Mobile & desktop PDPs including EN versions' },
    countNote: { zh: '12 套详情案例', en: '12 PDP Systems' },
    url: PORTFOLIO_URLS.productDetails,
    previewImage: `${PORTFOLIO_BASE}/images/visual-xiaomi-cat-eye-2.webp`,
  },
  {
    title: { zh: '70mai 品牌官网', en: '70mai Brand Website' },
    scope: { zh: '国内官网 0–1 策划设计与开发对接，首创行业 4K 无修实拍内容平台', en: 'Official domestic site 0–1 & first 4K real-footage hub' },
    countNote: { zh: '官网与 4K 平台', en: 'Web & 4K Hub' },
    url: PORTFOLIO_URLS.brandWebsite,
    previewImage: `${PORTFOLIO_BASE}/images/visual-brand-website-cover.webp`,
  },
  {
    title: { zh: 'MaiX 品牌 IP 营销', en: 'MaiX Brand IP' },
    scope: { zh: '企业 IP 角色设定、3D 模型、定制版产品、动画短片与三阶段品牌运营', en: 'Brand character 3D assets, custom SKU & animated film' },
    countNote: { zh: 'IP 资产与短片', en: 'IP & Short Film' },
    url: PORTFOLIO_URLS.ipMarketing,
    previewImage: `${PORTFOLIO_BASE}/projects/ip-marketing/dashcam-edition.preview.webp`,
  },
];

export const CONTACT_INFO = {
  phone: '15870621206',
  email: '2464686132@qq.com',
  wechat: '15870621206',
  location: { zh: '中国 · 上海', en: 'Shanghai, China' },
};
