import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { BiText, Lang } from '../data/dossierData';

interface FlagshipLaunchPlaybookProps {
  lang: Lang;
}

type WorkbenchTab = 'benchmark' | 'bom' | 'qa' | 'vendor';
type BrandKey = 'apple' | 'samsung' | 'honor';
type SkuTier = 'flagship' | 'core';
type BomStage = 'all' | 'tease' | 'launch' | 'convert';
type WeightPreset = 'craft' | 'budget' | 'speed';

interface BrandBenchmark {
  id: BrandKey;
  name: BiText;
  tag: BiText;
  coreSpine: BiText;
  visualGrammar: BiText;
  globalRollout: BiText;
  methodologyTakeaway: BiText;
  signatureDeliverables: BiText[];
}

interface BomItem {
  id: string;
  code: string;
  name: BiText;
  stage: Exclude<BomStage, 'all'>;
  stageLabel: BiText;
  window: string;
  tiers: SkuTier[];
  owner: BiText;
  governanceTag: BiText;
  defaultChecked: boolean;
}

interface QaCheckpoint {
  id: string;
  gate: BiText;
  title: BiText;
  criterion: BiText;
  severity: 'P0' | 'P1';
  defaultStatus: 'pass' | 'rework';
}

interface VendorBid {
  id: string;
  name: BiText;
  positioning: BiText;
  quoteRender: number; // 万 RMB
  quoteFilm: number;
  quoteKvGlobal: number;
  scores: {
    craft: number;
    budget: number;
    speed: number;
    global: number;
  };
  leadDays: number;
  note: BiText;
}

const BRAND_BENCHMARKS: BrandBenchmark[] = [
  {
    id: 'apple',
    name: { zh: 'Apple', en: 'Apple' },
    tag: { zh: '工业雕塑感 · 单点技术减法', en: 'Industrial Monolith · Single-Hero Focus' },
    coreSpine: {
      zh: '单屏只验证 1 个可感知工程跃升（如钛金属 / 潜望光学），用极致克制的叙事放大技术稀缺感。',
      en: 'Dedicates each narrative beat to one tangible engineering leap (e.g. Titanium / Optical Sensor) with radical restraint.',
    },
    visualGrammar: {
      zh: '纯黑棚拍微距雕刻硬件材质 + 极简纯白参数页；弱化冗余旁白，靠光影转场与材质声效建立全球无国界审美。',
      en: 'Black-box macro choreography sculpting material surfaces paired with clinical white spec layouts—zero localization friction.',
    },
    globalRollout: {
      zh: 'Keynote 全球同频首发 → 官网 4K 交互滚动叙事 → 全球一线地标单一产品极简大牌。',
      en: 'Synchronized global keynote → interactive 4K scroll-driven web storytelling → monolithic flagship OOH in tier-1 capitals.',
    },
    methodologyTakeaway: {
      zh: '沉淀「5 秒单点聚焦法」：砍掉参数堆砌，将复杂底层技术压缩为一帧即可看懂的视觉奇观与用户利益点。',
      en: 'Codified the 5-Second Hero Rule: strip spec clutter and compress engineering upgrades into one unmistakable visual proof.',
    },
    signatureDeliverables: [
      { zh: '微距材质 ID 电影感短片', en: 'Macro Material ID Hero Film' },
      { zh: '官网 4K 滚动叙事母版', en: '4K Scroll-Narrative Web Master' },
      { zh: '无文字损耗地标大牌 KV', en: 'Language-Free Landmark OOH KV' },
    ],
  },
  {
    id: 'samsung',
    name: { zh: 'Samsung 三星', en: 'Samsung' },
    tag: { zh: '全球地标共振 · 模块化区域适配', en: 'Global OOH Sync · Modular Localization' },
    coreSpine: {
      zh: '围绕 Galaxy Unpacked 与多设备 AI 生态互联，打造高能量、强节奏的全球同步声量引爆。',
      en: 'Anchors Galaxy Unpacked around connected ecosystem scenarios and synchronized high-impact global buzz.',
    },
    visualGrammar: {
      zh: '高饱和动态光效 + 裸眼 3D 地标大屏 + 强节奏剪辑，天然适配 YouTube / TikTok / 线下零售联屏二次分发。',
      en: 'Kinetic lighting, naked-eye 3D landmark screens, and snappy rhythmic edits built for multi-ratio social & retail syndication.',
    },
    globalRollout: {
      zh: '悬念倒计时预热 → Unpacked 全球发布 → 区域市场在统一母版内 48h 替换语言、达人与零售价格卡。',
      en: 'Teaser countdown → Unpacked broadcast → 48-hour regional adaptation swapping copy, KOL cuts, and retail overlays.',
    },
    methodologyTakeaway: {
      zh: '沉淀「母版统一 + 区域可插拔」物料架构：核心 3D 底座与主视觉全球锁定，文字/卖点/合规脚标独立分层交付。',
      en: 'Codified Modular Master Architecture: lock global 3D & hero frames while separating copy, legal footnotes, and retail layers.',
    },
    signatureDeliverables: [
      { zh: '多比例全球 OOH / 零售联屏母版', en: 'Multi-Ratio Global OOH & Retail Kit' },
      { zh: '生态多端互联场景短视频组', en: 'Connected Ecosystem Scenario Cuts' },
      { zh: '48h 区域快速本地化分层包', en: '48h Regional Localization Pack' },
    ],
  },
  {
    id: 'honor',
    name: { zh: '荣耀 HONOR', en: 'HONOR' },
    tag: { zh: '科技人文张力 · 双轨转化闭环', en: 'Tech-Humanism · Dual-Track Conversion' },
    coreSpine: {
      zh: '以「轻薄折叠、护眼屏、鹰眼影像、AI 魔法」等工程极限为矛，兼顾海内外品牌高端势能与国内电商强转化。',
      en: 'Turns engineering breakthroughs (ultra-slim foldables, eye-comfort, AI imaging) into human-centric flagship equity and retail conversion.',
    },
    visualGrammar: {
      zh: '暗调精密光影工业大片 + 实验室/极端环境硬核实证对比 + 手机/电脑/平板全场景统一视觉锚点。',
      en: 'Precision dark-studio industrial renders + extreme real-world proof tests + unified visual anchors across phone, PC, and tablet.',
    },
    globalRollout: {
      zh: 'MWC / 全球首发树高端心智 → 国内与欧洲/东南亚/中东双轨落地 → 电商自营商详与线下门店高密度承接。',
      en: 'Global stage authority (MWC/keynotes) → parallel CN & EMEA/SEA rollouts → high-converting e-commerce PDPs and retail displays.',
    },
    methodologyTakeaway: {
      zh: '沉淀「品牌势能 × 电商转化」双闭环：发布会级视觉与「能演示 vs 能承诺」商详实证打通，兼顾溢价与 ROI。',
      en: 'Codified Brand-to-ROI Dual Loop: pair keynote-grade craft with transparent PDP proof cards to protect both equity and conversion.',
    },
    signatureDeliverables: [
      { zh: '发布会巨幕 KV 与全场景设备图赏', en: 'Keynote Mega-Screen KV & Multi-Device Kit' },
      { zh: '实验室/实拍对比功能验证切片', en: 'Lab & Real-World Proof Comparison Clips' },
      { zh: '国内高转化商详 + 海外 Global 物料包', en: 'CN Conversion PDP + Global Asset Kit' },
    ],
  },
];

const BOM_ITEMS: BomItem[] = [
  {
    id: 'bom-id',
    code: 'AST-01',
    name: { zh: '核心技术 ID 爆炸图 & CMFP 材质 3D 渲染包', en: 'Core ID Exploded View & CMFP 3D Render Kit' },
    stage: 'tease',
    stageLabel: { zh: '预热蓄水', en: 'Tease' },
    window: 'W1–W3',
    tiers: ['flagship', 'core'],
    owner: { zh: '3D 制作方 + ID/产研', en: '3D Studio + ID/R&D' },
    governanceTag: { zh: '3D 底座可跨 SKU 复用', en: 'Modular 3D Reuse' },
    defaultChecked: true,
  },
  {
    id: 'bom-kv',
    code: 'AST-02',
    name: { zh: '全球统一主视觉 KV（16:9 / 9:16 / 3:4 / 超宽巨幕母版）', en: 'Global Hero KV Master (16:9 / 9:16 / 3:4 / Ultra-Wide)' },
    stage: 'tease',
    stageLabel: { zh: '预热蓄水', en: 'Tease' },
    window: 'W2–W4',
    tiers: ['flagship', 'core'],
    owner: { zh: '品牌创意 + 平面团队', en: 'Brand Creative + Graphic' },
    governanceTag: { zh: '文案/脚标独立分层', en: 'Layered Copy & Legal' },
    defaultChecked: true,
  },
  {
    id: 'bom-tvc',
    code: 'AST-03',
    name: { zh: '旗舰 60s 主 TVC + 15s/6s 社媒竖屏切片（中英双轨）', en: '60s Hero TVC + 15s/6s Vertical Social Cuts (CN/EN)' },
    stage: 'launch',
    stageLabel: { zh: '首发引爆', en: 'Launch' },
    window: 'W2–W6',
    tiers: ['flagship'],
    owner: { zh: '一级影视制作方 + 导演', en: 'Tier-1 Production House' },
    governanceTag: { zh: '预演分镜前置锁版', en: 'AI Pre-Viz Locked' },
    defaultChecked: true,
  },
  {
    id: 'bom-feature',
    code: 'AST-04',
    name: { zh: '外观片 & 核心卖点实拍对比短切片（嵌入商详首屏）', en: 'Industrial Design Film & Real-World Proof Clips' },
    stage: 'launch',
    stageLabel: { zh: '首发引爆', en: 'Launch' },
    window: 'W3–W6',
    tiers: ['flagship', 'core'],
    owner: { zh: '产品策划 + 棚拍/实测组', en: 'Product GTM + Shoot Team' },
    governanceTag: { zh: '5 秒直观验证核心卖点', en: '5s Visual Proof' },
    defaultChecked: true,
  },
  {
    id: 'bom-web',
    code: 'AST-05',
    name: { zh: '品牌官网 4K 交互产品页 & 无修实拍样张验证区', en: 'Official 4K Product Web Page & Raw Sample Gallery' },
    stage: 'launch',
    stageLabel: { zh: '首发引爆', en: 'Launch' },
    window: 'W4–W7',
    tiers: ['flagship'],
    owner: { zh: '官网前端 + 视觉设计', en: 'Web Dev + Visual Design' },
    governanceTag: { zh: 'CN / Global 双站同频', en: 'CN & Global Sync' },
    defaultChecked: true,
  },
  {
    id: 'bom-pdp',
    code: 'AST-06',
    name: { zh: '全渠道电商商详（京东/天猫/有品 + 透明配件总价卡）', en: 'E-Commerce PDPs (JD/Tmall + Transparent Bundle Cards)' },
    stage: 'convert',
    stageLabel: { zh: '转化承接', en: 'Convert' },
    window: 'W4–W7',
    tiers: ['flagship', 'core'],
    owner: { zh: '电商视觉 + 运营/客服', en: 'E-Comm Design + Ops' },
    governanceTag: { zh: '防退货与转化摩擦校验', en: 'Friction-Audited' },
    defaultChecked: true,
  },
  {
    id: 'bom-ooh',
    code: 'AST-07',
    name: { zh: '海外 Amazon A+ 及欧洲/东南亚干道大牌与公交 OOH 延展', en: 'Overseas Amazon A+ & EU/SEA Billboard / Transit OOH' },
    stage: 'convert',
    stageLabel: { zh: '转化承接', en: 'Convert' },
    window: 'W5–W7',
    tiers: ['flagship'],
    owner: { zh: '海外区域市场 + 执行方', en: 'Regional GTM + Agency' },
    governanceTag: { zh: '区域法务与安全边界校验', en: 'Regional Compliance' },
    defaultChecked: false,
  },
  {
    id: 'bom-pack',
    code: 'AST-08',
    name: { zh: '线下体验店展陈规范 & 包材高清印刷专色工艺文件', en: 'Retail Display Guidelines & Print-Ready Packaging Art' },
    stage: 'convert',
    stageLabel: { zh: '转化承接', en: 'Convert' },
    window: 'W3–W6',
    tiers: ['flagship', 'core'],
    owner: { zh: '包材专员 + 供应链打样', en: 'Packaging Lead + Print' },
    governanceTag: { zh: '提前 W3 前置锁专色', en: 'W3 Pantone Lock' },
    defaultChecked: true,
  },
];

const QA_CHECKPOINTS: QaCheckpoint[] = [
  {
    id: 'qa-cmfp',
    gate: { zh: 'Gate 01 · 材质光影', en: 'Gate 01 · CMFP Fidelity' },
    title: { zh: '金属/玻璃/机身纹理与真机打样色差 ≤ ΔE 2.0', en: 'Render Material & Color Accuracy vs. Physical Sample' },
    criterion: { zh: '暗调光影下机身接缝、镜头镀膜与 Logo 工艺须与量产机一致，杜绝塑料感渲染失真。', en: 'Seams, lens coating, and logo finish match mass-production units with zero plastic artifacts.' },
    severity: 'P0',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-promise',
    gate: { zh: 'Gate 02 · 合规红线', en: 'Gate 02 · Legal Red-Line' },
    title: { zh: '「能演示 vs 能承诺」技术边界与实验室脚标核验', en: 'Demo vs. Promise Claim & Lab Footnote Audit' },
    criterion: { zh: '所有画质、续航、广角与双摄对比均标注实测条件，零夸大宣传、一次通过法务/BGC 审核。', en: 'Every optical, battery, or FOV claim carries audited lab footnotes for first-pass legal/BGC sign-off.' },
    severity: 'P0',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-ratio',
    gate: { zh: 'Gate 03 · 全球适配', en: 'Gate 03 · Global Ratios' },
    title: { zh: '横屏 16:9 / 竖屏 9:16 / 户外超宽安全裁切区校验', en: 'Safe-Zone Cropping Across 16:9, 9:16 & OOH Ratios' },
    criterion: { zh: '英文/欧语长文案膨胀 30% 后不遮挡产品主体，各市场主视觉保持一致视觉重心。', en: '30% longer European/EN copy never obscures hardware silhouette; focal hierarchy stays intact.' },
    severity: 'P1',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-sku',
    gate: { zh: 'Gate 04 · 转化防摩擦', en: 'Gate 04 · Conversion UX' },
    title: { zh: '电商首屏 5 秒卖点验证 & 透明配件总价卡检查', en: '5-Second Above-the-Fold Proof & Bundle Price Clarity' },
    criterion: { zh: '实拍对比动图/切片直接嵌入核心卖点旁，标配与选配配件清晰区分，降低售前跳出与退货。', en: 'Side-by-side proof embedded beside claims; required accessories and total cost clearly stated.' },
    severity: 'P1',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-print',
    gate: { zh: 'Gate 05 · 印刷与性能', en: 'Gate 05 · Print & Web' },
    title: { zh: '包材 CMYK/专色出血验收 + 官网 4K 物料首屏加载优化', en: 'Packaging CMYK/Bleed QA + 4K Web Asset Compression' },
    criterion: { zh: '印刷源文件 300dpi 转曲无缺字；官网 WebP/MP4 码率分级压缩，兼顾画质与秒开。', en: '300dpi outlined print files verified; WebP/MP4 bitrate tiers keep 4K visuals crisp and fast.' },
    severity: 'P1',
    defaultStatus: 'pass',
  },
];

const VENDOR_BIDS: VendorBid[] = [
  {
    id: 'vendor-a',
    name: { zh: '供应商 A · 战略一级影视/3D 厂牌', en: 'Vendor A · Tier-1 Film & 3D Studio' },
    positioning: { zh: '顶级光学材质与发布会大片水准', en: 'Keynote-grade industrial & optical craft' },
    quoteRender: 42,
    quoteFilm: 118,
    quoteKvGlobal: 28,
    scores: { craft: 96, budget: 70, speed: 84, global: 95 },
    leadDays: 38,
    note: { zh: '适合 S 级全球旗舰主盘，亦可作为高优先级熔断兜底方。', en: 'Ideal for S-tier global flagships and high-priority failover.' },
  },
  {
    id: 'vendor-b',
    name: { zh: '供应商 B · 消费科技垂直高复用团队', en: 'Vendor B · Consumer Tech Modular Team' },
    positioning: { zh: '擅长 3D 底座复用与双 SKU 并行控本', en: 'Modular 3D reuse & tight twin-SKU budgets' },
    quoteRender: 26,
    quoteFilm: 74,
    quoteKvGlobal: 19,
    scores: { craft: 87, budget: 94, speed: 90, global: 84 },
    leadDays: 30,
    note: { zh: '1.3× 预算双发与常规主力款综合性价比最优。', en: 'Best ROI for 1.3x twin-SKU launches and core lineup rollouts.' },
  },
  {
    id: 'vendor-c',
    name: { zh: '供应商 C · 敏捷全案执行制作方', en: 'Vendor C · Agile Rapid-Turnaround Agency' },
    positioning: { zh: '多线并行压期冲刺与社媒高频延展', en: 'Compressed sprints & high-volume social kits' },
    quoteRender: 24,
    quoteFilm: 68,
    quoteKvGlobal: 22,
    scores: { craft: 79, budget: 88, speed: 96, global: 78 },
    leadDays: 22,
    note: { zh: '适合大促节点/压期加急延展，P0 材质需前置盯审。', en: 'Strong for compressed promos; requires strict P0 CMFP gating.' },
  },
];

const WEIGHT_CONFIG: Record<
  WeightPreset,
  {
    label: BiText;
    weights: { craft: number; budget: number; speed: number; global: number };
  }
> = {
  craft: {
    label: { zh: 'S 级全球旗舰（重质感）', en: 'S-Tier Flagship (Craft First)' },
    weights: { craft: 0.4, budget: 0.2, speed: 0.15, global: 0.25 },
  },
  budget: {
    label: { zh: '双 SKU 复用（重控本）', en: 'Twin-SKU Reuse (Budget First)' },
    weights: { craft: 0.25, budget: 0.4, speed: 0.2, global: 0.15 },
  },
  speed: {
    label: { zh: '提前压期（重交付）', en: 'Pull-In Crunch (Speed First)' },
    weights: { craft: 0.25, budget: 0.2, speed: 0.4, global: 0.15 },
  },
};

export function FlagshipLaunchPlaybook({ lang }: FlagshipLaunchPlaybookProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('benchmark');
  const [selectedBrand, setSelectedBrand] = useState<BrandKey>('apple');
  const [skuTier, setSkuTier] = useState<SkuTier>('flagship');
  const [bomStage, setBomStage] = useState<BomStage>('all');
  const [checkedBom, setCheckedBom] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(BOM_ITEMS.map((item) => [item.id, item.defaultChecked]))
  );
  const [qaStatus, setQaStatus] = useState<Record<string, 'pass' | 'rework'>>(
    () =>
      Object.fromEntries(
        QA_CHECKPOINTS.map((item) => [item.id, item.defaultStatus])
      )
  );
  const [weightPreset, setWeightPreset] = useState<WeightPreset>('craft');
  const [copied, setCopied] = useState(false);

  const activeBrand =
    BRAND_BENCHMARKS.find((b) => b.id === selectedBrand) ?? BRAND_BENCHMARKS[0];

  const visibleBomItems = useMemo(
    () =>
      BOM_ITEMS.filter(
        (item) =>
          item.tiers.includes(skuTier) &&
          (bomStage === 'all' || item.stage === bomStage)
      ),
    [skuTier, bomStage]
  );

  const bomProgress = useMemo(() => {
    const tierItems = BOM_ITEMS.filter((item) => item.tiers.includes(skuTier));
    const done = tierItems.filter((item) => checkedBom[item.id]).length;
    return {
      done,
      total: tierItems.length,
      pct: Math.round((done / Math.max(1, tierItems.length)) * 100),
    };
  }, [skuTier, checkedBom]);

  const qaSummary = useMemo(() => {
    const passed = QA_CHECKPOINTS.filter(
      (item) => qaStatus[item.id] === 'pass'
    ).length;
    const p0Blocked = QA_CHECKPOINTS.some(
      (item) => item.severity === 'P0' && qaStatus[item.id] === 'rework'
    );
    return {
      passed,
      total: QA_CHECKPOINTS.length,
      pct: Math.round((passed / QA_CHECKPOINTS.length) * 100),
      p0Blocked,
    };
  }, [qaStatus]);

  const rankedVendors = useMemo(() => {
    const w = WEIGHT_CONFIG[weightPreset].weights;
    return VENDOR_BIDS.map((v) => {
      const totalQuote = v.quoteRender + v.quoteFilm + v.quoteKvGlobal;
      const weightedScore = Number(
        (
          v.scores.craft * w.craft +
          v.scores.budget * w.budget +
          v.scores.speed * w.speed +
          v.scores.global * w.global
        ).toFixed(1)
      );
      return { ...v, totalQuote, weightedScore };
    }).sort((a, b) => b.weightedScore - a.weightedScore);
  }, [weightPreset]);

  const handleCopyPlaybook = async () => {
    const text =
      lang === 'zh'
        ? `【全球旗舰上市创意标准化工作台 — 黄友情 Aurora】\n1. 体系拆解：Apple（单点工业雕塑感）× Samsung（全球地标与 48h 区域可插拔）× 荣耀（科技人文 × 商详转化双闭环）\n2. 上市物料清单：${bomProgress.total} 项核心资产（已完成勾选 ${bomProgress.done}/${bomProgress.total}）\n3. 视觉验收红线：5 大 Gate（含 P0 材质 ΔE≤2.0 与「能演示 vs 能承诺」法务红线）\n4. 供应商比价模板：支持按质感/控本/压期三档权重自动算分与熔断备选`
        : `[Global Flagship Launch Creative Playbook — Aurora Huang]\n1. Benchmarks: Apple (Single-Hero Monolith) × Samsung (Global OOH & 48h Modular Pack) × HONOR (Tech-Humanism × Conversion Loop)\n2. Asset BOM: ${bomProgress.total} core deliverables (${bomProgress.done}/${bomProgress.total} ready)\n3. Visual QA Gates: 5 checkpoints incl. P0 CMFP accuracy & Demo-vs-Promise compliance\n4. Vendor Bid Matrix: Weighted auto-scoring across Craft / Budget / Speed presets`;

    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Fallback ignored gracefully
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { id: WorkbenchTab; label: BiText; icon: typeof Sparkles }[] = [
    {
      id: 'benchmark',
      label: { zh: '01 旗舰体系拆解', en: '01 Global Benchmarks' },
      icon: Sparkles,
    },
    {
      id: 'bom',
      label: { zh: '02 上市物料清单', en: '02 Launch Asset BOM' },
      icon: Layers,
    },
    {
      id: 'qa',
      label: { zh: '03 视觉验收表', en: '03 Visual QA Gates' },
      icon: ShieldCheck,
    },
    {
      id: 'vendor',
      label: { zh: '04 供应商比价模板', en: '04 Vendor Bid Matrix' },
      icon: Scale,
    },
  ];

  return (
    <div className="mt-10 overflow-hidden rounded-[26px] border border-[#DFDDD6] bg-white shadow-[0_24px_54px_-28px_rgba(12,13,16,0.18)]">
      {/* Top Dark Studio Workbench Header (Harmonized with MeltKit Obsidian) */}
      <div className="border-b border-white/[0.08] bg-[#0B0B0D] px-5 py-6 text-[#F4F4F4] sm:px-8 sm:py-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-wider text-white/55">
              {lang === 'zh'
                ? 'VIBE CODING 交互方法论模型 · 全球旗舰发布标准化资产'
                : 'VIBE CODING INTERACTIVE MODEL · GLOBAL FLAGSHIP PLAYBOOK'}
            </p>
            <h4 className="mt-2 font-serif text-2xl font-medium tracking-tight text-white sm:text-[26px]">
              {lang === 'zh'
                ? '拆解 Apple / 三星 / 荣耀全球创意体系：上市清单 · 视觉验收 · 供应商比价'
                : 'Deconstructing Apple, Samsung & HONOR Launch Systems: BOM · QA · Vendor Matrix'}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-white/60 sm:text-[13px]">
              {lang === 'zh'
                ? '将旗舰上市方法论用 Vibe Coding 沉淀为可实时演练的交互工作台，点击下方四个模块直接体验参数切换与动态算分。'
                : 'An interactive Vibe-Coded workbench turning flagship launch craft into live checklists, QA red-lines, and weighted vendor scoring.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyPlaybook}
            className="inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-4 text-xs font-medium text-white/90 transition-colors duration-150 hover:bg-[#F4F4F4] hover:text-[#0B0B0D] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'zh' ? '已复制模板摘要' : 'Copied Summary'}</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'zh' ? '复制方法论框架' : 'Copy Framework'}</span>
              </>
            )}
          </button>
        </div>

        {/* 4-Module Interactive Pill Switcher */}
        <div
          role="tablist"
          aria-label={
            lang === 'zh'
              ? '切换旗舰上市方法论交互模块'
              : 'Switch launch methodology modules'
          }
          className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#16161A] p-1.5 sm:inline-flex sm:rounded-full"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#F4F4F4] text-[#0B0B0D] shadow-[0_6px_16px_-6px_rgba(255,255,255,0.4)]'
                    : 'text-white/65 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Workbench Body */}
      <div className="bg-[#F9F8F5] p-5 sm:p-8">
        <AnimatePresence mode="wait">
          {/* MODULE 01: Apple / Samsung / HONOR Global Creative System Deconstruction */}
          {activeTab === 'benchmark' && (
            <motion.div
              key="wb-benchmark"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {/* Brand Selector Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {BRAND_BENCHMARKS.map((brand) => {
                  const isActive = brand.id === activeBrand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => setSelectedBrand(brand.id)}
                      aria-pressed={isActive}
                      className={`rounded-[18px] border p-4 text-left transition-all duration-150 ${
                        isActive
                          ? 'border-[#0C0D10] bg-[#0C0D10] text-[#F9F8F5] shadow-[0_14px_28px_-16px_rgba(12,13,16,0.5)]'
                          : 'border-[#DFDDD6] bg-white text-[#0C0D10] hover:border-[#1D3B66]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-semibold">
                          {brand.name[lang]}
                        </span>
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-white/60' : 'text-[#1D3B66]'
                          }`}
                        >
                          {isActive
                            ? lang === 'zh'
                              ? '当前拆解'
                              : 'ACTIVE'
                            : lang === 'zh'
                              ? '点击切换'
                              : 'SELECT'}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isActive ? 'text-white/75' : 'text-[#5A5955]'
                        }`}
                      >
                        {brand.tag[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Brand Deconstruction Dossier */}
              <motion.div
                key={`${activeBrand.id}-${lang}`}
                initial={{ opacity: 0.35, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-[#DFDDD6] bg-[#DFDDD6] lg:grid-cols-12"
              >
                <div className="bg-white p-5 sm:p-6 lg:col-span-4">
                  <p className="font-mono text-[10.5px] font-medium tracking-wider text-[#1D3B66]">
                    {lang === 'zh' ? '01 核心叙事主轴' : '01 NARRATIVE SPINE'}
                  </p>
                  <p className="mt-2 text-sm leading-[1.78] text-[#22242A]">
                    {activeBrand.coreSpine[lang]}
                  </p>
                </div>

                <div className="bg-white p-5 sm:p-6 lg:col-span-4">
                  <p className="font-mono text-[10.5px] font-medium tracking-wider text-[#1D3B66]">
                    {lang === 'zh' ? '02 视觉与影片语法' : '02 VISUAL & FILM GRAMMAR'}
                  </p>
                  <p className="mt-2 text-sm leading-[1.78] text-[#22242A]">
                    {activeBrand.visualGrammar[lang]}
                  </p>
                </div>

                <div className="bg-white p-5 sm:p-6 lg:col-span-4">
                  <p className="font-mono text-[10.5px] font-medium tracking-wider text-[#1D3B66]">
                    {lang === 'zh' ? '03 全球发布与区域节拍' : '03 GLOBAL ROLLOUT CADENCE'}
                  </p>
                  <p className="mt-2 text-sm leading-[1.78] text-[#22242A]">
                    {activeBrand.globalRollout[lang]}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 bg-[#F1EFEA]/85 p-5 sm:flex-row sm:items-center sm:px-6 lg:col-span-12">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#1D3B66]">
                      {lang === 'zh'
                        ? '沉淀可复用方法论'
                        : 'DISTILLED PLAYBOOK TAKEAWAY'}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#0C0D10]">
                      {activeBrand.methodologyTakeaway[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeBrand.signatureDeliverables.map((del) => (
                      <span
                        key={del.en}
                        className="border border-[#DFDDD6] bg-white px-3 py-1.5 text-xs font-medium text-[#35363A]"
                      >
                        {del[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* MODULE 02: Interactive Launch Asset BOM */}
          {activeTab === 'bom' && (
            <motion.div
              key="wb-bom"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Tier & Stage Filter Toolbar + Live Readiness Counter */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-[#DFDDD6] bg-white p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1 rounded-full border border-[#DFDDD6] bg-[#F1EFEA] p-1">
                    {(
                      [
                        {
                          id: 'flagship',
                          label: { zh: 'S 级全球旗舰', en: 'S-Tier Global' },
                        },
                        {
                          id: 'core',
                          label: { zh: '常规主推款', en: 'Core SKU' },
                        },
                      ] as const
                    ).map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSkuTier(tier.id)}
                        className={`min-h-[34px] rounded-full px-3.5 text-xs font-medium transition-colors duration-150 ${
                          skuTier === tier.id
                            ? 'bg-[#0C0D10] text-[#F9F8F5]'
                            : 'text-[#5A5955] hover:text-[#0C0D10]'
                        }`}
                      >
                        {tier.label[lang]}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {(
                      [
                        { id: 'all', label: { zh: '全部阶段', en: 'All' } },
                        { id: 'tease', label: { zh: '预热蓄水', en: 'Tease' } },
                        { id: 'launch', label: { zh: '首发引爆', en: 'Launch' } },
                        { id: 'convert', label: { zh: '转化承接', en: 'Convert' } },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setBomStage(st.id)}
                        className={`min-h-[32px] rounded-full border px-3 text-xs font-medium transition-colors duration-150 ${
                          bomStage === st.id
                            ? 'border-[#1D3B66] bg-[#1D3B66] text-white'
                            : 'border-[#DFDDD6] bg-[#F9F8F5] text-[#5A5955] hover:border-[#0C0D10] hover:text-[#0C0D10]'
                        }`}
                      >
                        {st.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                  <span className="text-[#5A5955]">
                    {lang === 'zh' ? '齐套进度' : 'READINESS'}{' '}
                    <strong className="text-[#0C0D10]">
                      {bomProgress.done}/{bomProgress.total}
                    </strong>
                  </span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-[#EAE8E1]">
                    <div
                      className="h-full bg-[#1D3B66] transition-all duration-300"
                      style={{ width: `${bomProgress.pct}%` }}
                    />
                  </div>
                  <span className="font-semibold text-[#1D3B66]">
                    {bomProgress.pct}%
                  </span>
                </div>
              </div>

              {/* Interactive Checklist Table */}
              <div className="divide-y divide-[#EAE8E1] overflow-hidden rounded-[18px] border border-[#DFDDD6] bg-white">
                {visibleBomItems.map((item) => {
                  const isChecked = Boolean(checkedBom[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setCheckedBom((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      aria-pressed={isChecked}
                      className="grid w-full grid-cols-1 gap-2 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[#F9F8F5] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-5"
                    >
                      <div className="flex items-center gap-3 sm:col-span-6">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isChecked
                              ? 'border-[#1D3B66] bg-[#1D3B66] text-white'
                              : 'border-[#C8C5BC] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="font-mono text-[10.5px] text-[#1D3B66] tabular-nums">
                            {item.code} · {item.stageLabel[lang]} · {item.window}
                          </span>
                          <p
                            className={`mt-0.5 text-xs font-semibold sm:text-[13px] ${
                              isChecked ? 'text-[#0C0D10]' : 'text-[#5A5955]'
                            }`}
                          >
                            {item.name[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="pl-8 text-xs text-[#5A5955] sm:col-span-3 sm:pl-0">
                        {item.owner[lang]}
                      </div>

                      <div className="pl-8 sm:col-span-3 sm:pl-0 sm:text-right">
                        <span className="font-mono text-[11px] font-medium text-[#1D3B66]">
                          {item.governanceTag[lang]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* MODULE 03: Interactive Visual QA Scorecard & Red-Flag Circuit Breaker */}
          {activeTab === 'qa' && (
            <motion.div
              key="wb-qa"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Live QA Gate Status Banner */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 rounded-[18px] border p-4 sm:px-5 ${
                  qaSummary.p0Blocked
                    ? 'border-[#B91C1C]/35 bg-[#FEF2F2] text-[#7F1D1D]'
                    : 'border-[#DFDDD6] bg-white text-[#0C0D10]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {qaSummary.p0Blocked ? (
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D3B66]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="text-sm font-bold">
                      {qaSummary.p0Blocked
                        ? lang === 'zh'
                          ? 'P0 红线未过审：禁止上线，触发限期复审 / 一级供应商熔断预案'
                          : 'P0 Red-Line Triggered: Launch Held — Initiate Rework or Tier-1 Failover'
                        : lang === 'zh'
                          ? '视觉与合规验收达标：准予进入全球母版锁版与全渠道分发'
                          : 'Visual & Compliance QA Cleared: Approved for Global Master Lock'}
                    </p>
                    <p className="mt-0.5 text-xs opacity-75">
                      {lang === 'zh'
                        ? '点击下方任意检查项的「通过 / 驳回」按钮，模拟真实审校红线触发逻辑。'
                        : 'Toggle any gate below between Pass and Rework to simulate real P0 launch-hold governance.'}
                    </p>
                  </div>
                </div>

                <div className="font-mono text-sm font-bold tabular-nums">
                  {qaSummary.passed}/{qaSummary.total} ({qaSummary.pct}%)
                </div>
              </div>

              {/* 5 Interactive QA Gate Rows */}
              <div className="divide-y divide-[#EAE8E1] overflow-hidden rounded-[18px] border border-[#DFDDD6] bg-white">
                {QA_CHECKPOINTS.map((cp) => {
                  const isPass = qaStatus[cp.id] === 'pass';
                  return (
                    <div
                      key={cp.id}
                      className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5"
                    >
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                          <span
                            className={`font-semibold ${
                              cp.severity === 'P0'
                                ? 'text-[#B91C1C]'
                                : 'text-[#1D3B66]'
                            }`}
                          >
                            [{cp.severity}]
                          </span>
                          <span className="text-[#5A5955]">{cp.gate[lang]}</span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#0C0D10]">
                          {cp.title[lang]}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5A5955]">
                          {cp.criterion[lang]}
                        </p>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DFDDD6] bg-[#F1EFEA] p-1">
                        <button
                          type="button"
                          onClick={() =>
                            setQaStatus((prev) => ({ ...prev, [cp.id]: 'pass' }))
                          }
                          className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors ${
                            isPass
                              ? 'bg-[#0C0D10] text-[#F9F8F5]'
                              : 'text-[#5A5955] hover:text-[#0C0D10]'
                          }`}
                        >
                          {lang === 'zh' ? '通过' : 'Pass'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setQaStatus((prev) => ({
                              ...prev,
                              [cp.id]: 'rework',
                            }))
                          }
                          className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors ${
                            !isPass
                              ? 'bg-[#B91C1C] text-white'
                              : 'text-[#5A5955] hover:text-[#B91C1C]'
                          }`}
                        >
                          {lang === 'zh' ? '驳回' : 'Rework'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* MODULE 04: Interactive Multi-Vendor Bid & Weighted Scoring Template */}
          {activeTab === 'vendor' && (
            <motion.div
              key="wb-vendor"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Dynamic Weight Scenario Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#DFDDD6] bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#5A5955]">
                    {lang === 'zh' ? '业务场景权重：' : 'SCORING PRESET:'}
                  </span>
                  {(Object.keys(WEIGHT_CONFIG) as WeightPreset[]).map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setWeightPreset(preset)}
                        className={`min-h-[34px] rounded-full px-3.5 text-xs font-medium transition-colors duration-150 ${
                          weightPreset === preset
                            ? 'bg-[#0C0D10] text-[#F9F8F5]'
                            : 'border border-[#DFDDD6] bg-[#F9F8F5] text-[#5A5955] hover:text-[#0C0D10]'
                        }`}
                      >
                        {WEIGHT_CONFIG[preset].label[lang]}
                      </button>
                    )
                  )}
                </div>

                <span className="font-mono text-[11px] text-[#1D3B66] tabular-nums">
                  {lang === 'zh'
                    ? `质感 ${Math.round(WEIGHT_CONFIG[weightPreset].weights.craft * 100)}% · 报价 ${Math.round(WEIGHT_CONFIG[weightPreset].weights.budget * 100)}% · 排期 ${Math.round(WEIGHT_CONFIG[weightPreset].weights.speed * 100)}% · 出海 ${Math.round(WEIGHT_CONFIG[weightPreset].weights.global * 100)}%`
                    : `Craft ${Math.round(WEIGHT_CONFIG[weightPreset].weights.craft * 100)}% · Cost ${Math.round(WEIGHT_CONFIG[weightPreset].weights.budget * 100)}% · Speed ${Math.round(WEIGHT_CONFIG[weightPreset].weights.speed * 100)}% · Global ${Math.round(WEIGHT_CONFIG[weightPreset].weights.global * 100)}%`}
                </span>
              </div>

              {/* Ranked Multi-Vendor Bid Matrix */}
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                {rankedVendors.map((vendor, rank) => {
                  const isTop = rank === 0;
                  return (
                    <div
                      key={vendor.id}
                      className={`flex flex-col justify-between rounded-[20px] border p-5 transition-all duration-200 ${
                        isTop
                          ? 'border-[#0C0D10] bg-[#0C0D10] text-[#F9F8F5] shadow-[0_18px_36px_-20px_rgba(12,13,16,0.55)]'
                          : 'border-[#DFDDD6] bg-white text-[#0C0D10]'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            className={`font-mono text-[10.5px] font-semibold tracking-wider ${
                              isTop ? 'text-[#C0D9E0]' : 'text-[#1D3B66]'
                            }`}
                          >
                            {isTop
                              ? lang === 'zh'
                                ? 'RECOMMENDED · 综合最优'
                                : 'TOP RANKED MATCH'
                              : rank === 1
                                ? lang === 'zh'
                                  ? 'BACKUP · 熔断备选'
                                  : 'FAILOVER BACKUP'
                                : lang === 'zh'
                                  ? 'OPTION 03 · 补充梯队'
                                  : 'OPTION 03'}
                          </span>
                          <span className="font-serif text-3xl font-semibold tabular-nums">
                            {vendor.weightedScore}
                          </span>
                        </div>

                        <h5 className="mt-2 text-sm font-bold leading-snug">
                          {vendor.name[lang]}
                        </h5>
                        <p
                          className={`mt-1 text-xs ${
                            isTop ? 'text-white/65' : 'text-[#5A5955]'
                          }`}
                        >
                          {vendor.positioning[lang]}
                        </p>

                        {/* Itemized Cost Breakdown */}
                        <div
                          className={`mt-4 space-y-1.5 border-y py-3 font-mono text-xs tabular-nums ${
                            isTop
                              ? 'border-white/12 text-white/80'
                              : 'border-[#EAE8E1] text-[#35363A]'
                          }`}
                        >
                          <div className="flex justify-between">
                            <span>{lang === 'zh' ? 'ID / 3D 渲染' : 'ID / 3D Renders'}</span>
                            <span>¥{vendor.quoteRender}W</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{lang === 'zh' ? 'TVC 与功能片' : 'TVC & Feature Films'}</span>
                            <span>¥{vendor.quoteFilm}W</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{lang === 'zh' ? 'KV 与海外延展' : 'KV & Global Kits'}</span>
                            <span>¥{vendor.quoteKvGlobal}W</span>
                          </div>
                          <div
                            className={`flex justify-between border-t pt-1.5 font-semibold ${
                              isTop
                                ? 'border-white/15 text-white'
                                : 'border-[#EAE8E1] text-[#0C0D10]'
                            }`}
                          >
                            <span>
                              {lang === 'zh'
                                ? `总报价 · ${vendor.leadDays} 天交付`
                                : `Total · ${vendor.leadDays}d Lead`}
                            </span>
                            <span>¥{vendor.totalQuote}W</span>
                          </div>
                        </div>
                      </div>

                      <p
                        className={`mt-3.5 text-xs leading-relaxed ${
                          isTop ? 'text-white/75' : 'text-[#5A5955]'
                        }`}
                      >
                        {vendor.note[lang]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
