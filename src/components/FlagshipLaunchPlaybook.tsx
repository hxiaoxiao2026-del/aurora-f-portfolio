import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { BiText, Lang } from '../data/dossierData';

interface FlagshipLaunchPlaybookProps {
  lang: Lang;
}

type WorkbenchTab = 'benchmark' | 'bom' | 'qa' | 'vendor';
type StudyViewMode = 'panorama' | 'deep';
type BrandKey = 'honor' | 'apple' | 'samsung';
type SkuTier = 'flagship' | 'core';
type BomStage = 'all' | 'tease' | 'launch' | 'convert';
type WeightPreset = 'craft' | 'budget' | 'speed';

interface LaunchFieldStudy {
  id: BrandKey;
  brand: BiText;
  edition: BiText;
  tag: BiText;
  kvSummaryShort: BiText;
  keynoteSummaryShort: BiText;
  regionalSummaryShort: BiText;
  kvGrammar: BiText;
  keynoteCadence: BiText;
  regionalRollout: BiText;
  studyNote: BiText;
  observedAssets: BiText[];
}

interface JudgmentCard {
  index: string;
  conclusion: BiText;
  painAction: BiText;
  source: BiText;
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
  quoteRender: number;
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

const LAUNCH_FIELD_STUDIES: LaunchFieldStudy[] = [
  {
    id: 'honor',
    brand: { zh: '荣耀 HONOR', en: 'HONOR' },
    edition: {
      zh: 'Magic V3 · 2024 中欧双轨与柏林 IFA 发布观察',
      en: 'Magic V3 · 2024 CN-EU & IFA Berlin Launch Study',
    },
    tag: {
      zh: '9.2mm 侧边刃口 KV · 三段式 Keynote · 中欧同母版',
      en: '9.2mm Edge KV · 3-Act Keynote · Shared CN-EU Master',
    },
    kvSummaryShort: {
      zh: '侧边剖面刃口配暗场轮廓光，不读文案即可先判读 9.2mm 物理厚度与 CMF 材质',
      en: 'Dark-studio razor-edge silhouette reads 9.2mm thinness & CMF before any copy',
    },
    keynoteSummaryShort: {
      zh: 'IFA 柏林三段式节奏：直板对比破题 → 铰链/电池工程自证 → 端云 AI 体验延展',
      en: 'IFA 3-act cadence: bar-phone thinness contrast → hinge/battery proof → cloud AI demos',
    },
    regionalSummaryShort: {
      zh: '国内 7 月与欧洲 9 月共享核心暗场 ID 母版，区域层切换 Google AI 与本地渠道信息',
      en: 'July CN & Sept EU rollouts shared core dark-studio CGI; regional layers swapped AI & carrier proof',
    },
    kvGrammar: {
      zh: 'Magic V3 全球主 KV 高频采用「侧边剖面刃口构图（Profile Edge）」配暗场单侧轮廓光，让闭合 9.2mm / 展开 4.35mm / 226g 的物理厚度在脱离文案时就能先被肉眼判读；ID 图则聚焦丝绸棕/苔原绿 CMF 质感、八边形穹顶镜头与铰链微距特写，确保 16:9 发布会巨幕与 3:4 竖版海报的视觉重心统一。',
      en: 'Magic V3 hero KVs lean heavily on a razor-edge profile silhouette under single-side dark-studio rim lighting so the 9.2mm folded / 4.35mm unfolded thickness reads before any copy. ID plates highlight Silk Brown/Tundra Green CMF, the octagonal camera dome, and macro hinge craft consistently across 16:9 keynote and 3:4 vertical crops.',
    },
    keynoteCadence: {
      zh: '观察 2024.09 柏林 IFA 全球发布编排：开场不先铺陈参数表，而是直接以 9.2mm 厚度与直板旗舰对比破题（翻转“折叠屏厚重”偏见）→ 中段拆解鲁班盾构钢铰链与青海湖硅碳电池（建立工程可信度）→ 后段切入端云协同 AI 体验（如 Google Cloud 合作演示），形成「形态直觉 → 结构自证 → 场景延展」的三段节奏。',
      en: 'At IFA Berlin (Sept 2024), the keynote skipped spec lists upfront: Act 1 opened with the 9.2mm silhouette directly beside bar flagships to challenge foldable bulk bias; Act 2 unpacked the Super Steel Hinge and silicon-carbon battery for engineering credibility; Act 3 shifted to cloud-device AI demos with Google Cloud.',
    },
    regionalRollout: {
      zh: '国内首发（7 月）与欧洲 IFA 全球发布（9 月）间隔约 2 个月，复盘两套物料可见其共享同一套暗场 ID 渲染与主 KV 视觉母版；但在欧洲落地时，将功能演示与零售展陈重心切换为 Google AI 工具链、欧洲运营商渠道实机对比及面向本地语境的轻薄传播，在守住系列辨识度的同时降低跨区域重复制作成本。',
      en: 'With ~2 months between the July China debut and September IFA rollout, both markets shared the same core dark-studio ID renders and hero KV master. European localization swapped functional proof layers toward Google AI demos, carrier retail comparisons, and localized thinness storytelling—preserving series unity without duplicating core CGI.',
    },
    studyNote: {
      zh: '个人研究笔记：这次发布最值得借鉴的实操点，是把复杂工程突破先翻译成一个「不读文字也能看懂」的几何主视角（侧边厚度刃口），再让 Keynote 叙事与中/欧区域物料共用底层视觉母版、仅替换区域信息层。',
      en: 'Field Note: The key transferable lesson is finding one language-free geometric angle (the edge profile) that communicates an engineering leap visually first, then structuring Keynote beats and CN/EU regional kits as layered adaptations on one shared master.',
    },
    observedAssets: [
      { zh: '9.2mm 侧边刃口主 KV 构图', en: '9.2mm Edge-Profile Hero KV' },
      { zh: 'CMF 与铰链微距 ID 图组', en: 'CMF & Macro Hinge ID Plates' },
      { zh: '中欧同母版区域分层落地包', en: 'Shared-Master CN/EU Regional Kit' },
    ],
  },
  {
    id: 'apple',
    brand: { zh: 'Apple', en: 'Apple' },
    edition: {
      zh: 'iPhone 15 Pro / 16 Pro · 秋季全球发布观察',
      en: 'iPhone 15 Pro / 16 Pro · Autumn Global Launch Study',
    },
    tag: {
      zh: '材质微距 ID 语法 · 单节拍单卖点 · 无文字损耗 OOH',
      en: 'Macro Material ID · Single-Beat Pacing · Language-Free OOH',
    },
    kvSummaryShort: {
      zh: '去道具化纯黑棚拍微距雕刻钛金属拉丝与倒角光路，产品自身即唯一视觉叙事主体',
      en: 'Prop-free black-box macro studio light sculpts brushed titanium grain & chamfers',
    },
    keynoteSummaryShort: {
      zh: '90s 纯材质外观片定调，单章节只讲清 1 个工程跃升并以创作者实拍短片收口',
      en: '90s tactile ID film opens; each chapter proves one leap with real filmmaker footage',
    },
    regionalSummaryShort: {
      zh: '文案严格避让机身轮廓，多语种官网 4K 滚动页与地标 OOH 发布会后小时级同步上线',
      en: 'Zero text overlap over hardware enables hour-scale global 4K web & landmark OOH rollout',
    },
    kvGrammar: {
      zh: '在 15 Pro（5 级钛金属）与 16 Pro（沙漠钛金 / 相机控制键）两代主视觉中，KV 与 ID 图几乎不依赖环境场景堆砌，而是用纯黑棚拍极微距雕刻拉丝纹理与中框倒角光路；产品本身即画面唯一叙事主体，使同一张主图可直接无损投放到全球机场、地标大牌与官网首屏。',
      en: 'Across iPhone 15 Pro (Grade-5 Titanium) and 16 Pro (Desert Titanium / Camera Control), hero KVs strip away lifestyle props for pure black-box macro lighting that sculpts brushed metal grain and chamfer highlights—allowing one master plate to run globally across landmark OOH and web headers.',
    },
    keynoteCadence: {
      zh: 'Keynote 严格遵循「单段只讲清 1 个可感知工程跃升」的减法节奏：先由 90 秒纯材质/声音蒙太奇外观片定调（TVC 级工业雕塑感），随后在硅芯片、影像系统与续航章节间穿插导演/创作者实拍短片，用作品成片而非口播参数收口。',
      en: 'Keynote pacing enforces one tangible engineering leap per beat: opening with a ~90s tactile material/sound ID film, followed by modular chapters (silicon, camera, battery) each closed by real filmmaker footage rather than spec recitations.',
    },
    regionalRollout: {
      zh: '全球官网产品页（4K 滚动交互）与线下地标大牌在发布会结束数小时内同步上线。由于主视觉几乎不将文字压在产品结构上，多语言市场仅需替换极简短句与脚标，将区域本地化周期压缩到小时级且零审美折损。',
      en: 'Global interactive 4K product pages and tier-1 OOH go live within hours of the keynote. Because typography sits cleanly outside the hardware silhouette, regional teams only swap concise headlines and legal footnotes with near-zero visual degradation.',
    },
    studyNote: {
      zh: '个人研究笔记：在做硬件上市视觉规范时，如果主 KV 高度依赖中文排版或复杂道具，出海延展就会大幅返工；前置在 ID 图阶段锁死“无文案也能成立的光影构图”，是全球系列一致性的第一前提。',
      en: 'Field Note: When a hero KV depends heavily on dense copy or localized props, overseas rollout stalls in rework. Locking a lighting composition that holds up without text at the ID-render stage is the foundation of global consistency.',
    },
    observedAssets: [
      { zh: '微距材质 ID 外观短片语法', en: 'Macro Material ID Film Grammar' },
      { zh: '去道具化纯黑棚拍主 KV', en: 'Prop-Free Black-Box Hero KV' },
      { zh: '小时级多语种官网/OOH 母版', en: 'Zero-Overlap Global Web & OOH Master' },
    ],
  },
  {
    id: 'samsung',
    brand: { zh: 'Samsung 三星', en: 'Samsung' },
    edition: {
      zh: 'Galaxy S24 / Z Fold6 · Unpacked 全球发布观察',
      en: 'Galaxy S24 / Z Fold6 · Global Unpacked Study',
    },
    tag: {
      zh: '动态符号 KV · 多形态零售联屏 · 48h 区域可插拔包',
      en: 'Kinetic Symbol KV · Multi-Ratio Retail · 48h Regional Packs',
    },
    kvSummaryShort: {
      zh: '强图形符号锚点配多比例安全裁切区，适配竖屏社媒、零售联屏与巴黎裸眼 3D 大牌',
      en: 'Resilient Galaxy AI graphic anchor survives vertical social, retail walls & 3D OOH crops',
    },
    keynoteSummaryShort: {
      zh: '高密度日常场景演示短片串联，会后可直接拆条投放 YouTube / TikTok 二次传播',
      en: 'Tight scenario vignettes engineered for immediate post-keynote YouTube/TikTok cutdowns',
    },
    regionalSummaryShort: {
      zh: '总部锁死 3D 硬件底座，100+ 国家区域团队 48h 内在分层模板内替换权益与本地语言',
      en: 'HQ locks 3D hardware base while 100+ regional markets swap copy & trade-in offers in 48h',
    },
    kvGrammar: {
      zh: '从 S24 系列引入 Galaxy AI 四芒星动态符号，到 Z Fold6 在巴黎奥运周期结合裸眼 3D 地标大屏，其视觉语法强调“强图形锚点 + 多比例延展弹性”：即使在竖屏社媒、线下体验店联屏与异形户外大牌中频繁裁切，核心图形符号与机身姿态仍保持高识别度。',
      en: 'From introducing the Galaxy AI four-point star motif on S24 to pairing Z Fold6 with naked-eye 3D landmark billboards around Paris 2024, Samsung builds around resilient graphic anchors that survive aggressive cropping across vertical social, retail walls, and non-standard OOH.',
    },
    keynoteCadence: {
      zh: 'Unpacked 发布会节奏偏向高密度的“场景演示串联”：通过跨语种实时翻译、即圈即搜等高频日常痛点短片把 AI 技术迅速转译为大众消费功能，现场演示与片花之间切换紧凑，天然适配会后拆条用于 YouTube / TikTok 二次传播。',
      en: 'Unpacked relies on tight scenario-driven vignettes (Live Translate, Circle to Search) that translate AI stacks into everyday consumer gestures, structured in modular segments designed for immediate post-event YouTube/TikTok cutdowns.',
    },
    regionalRollout: {
      zh: '面对 100+ 国家和地区及庞大运营商零售体系，核心 3D 硬件底座与主 KV 由总部统一锁定，而区域市场在发布后 48 小时内于分层规范内替换当地语言、价格/以旧换新权益卡与本地 KOL 切片，平衡全球声势与门店转化。',
      en: 'Across 100+ markets and carrier retail networks, HQ locks core 3D hardware renders and hero KVs while regional teams swap copy, trade-in cards, and local creator clips inside layered templates within 48 hours.',
    },
    studyNote: {
      zh: '个人研究笔记：面向多渠道与多比例媒介分发时，不能把平面 KV 和视频做成“单幅静态画”，必须在项目启动阶段就定义好安全裁切区与文字/权益独立分层，才能承接后续密集的区域适配。',
      en: 'Field Note: For multi-channel global distribution, hero KVs and films cannot be designed as rigid single-ratio frames—defining safe crop zones and decoupled copy/offer layers at kickoff is what enables fast regional execution.',
    },
    observedAssets: [
      { zh: '多比例 OOH 与零售联屏规范', en: 'Multi-Ratio OOH & Retail Grid Spec' },
      { zh: '可拆条式场景功能短片组', en: 'Modular Scenario Cutdown Films' },
      { zh: '48h 区域分层本地化模板', en: '48h Layered Regional Pack' },
    ],
  },
];

const JUDGMENT_CARDS: JudgmentCard[] = [
  {
    index: '01',
    conclusion: {
      zh: '几何先行：无文案也能成立的主 KV 构图',
      en: 'Geometry First: Language-Free Hero KVs',
    },
    painAction: {
      zh: '痛点：依赖中文排版与生活道具的主视觉出海返工率极高。动作：在 ID 渲染阶段即锁定单侧光路与轮廓主角，使 16:9 / 3:4 / OOH 无损通用。',
      en: 'Gap: Copy-heavy KVs stall overseas rollouts. Action: Lock text-free rim-lit hardware silhouettes at ID-render stage for lossless multi-ratio scaling.',
    },
    source: {
      zh: '出处观察：HONOR Magic V3 9.2mm 刃口 KV · Apple 钛金属微距',
      en: 'Ref: HONOR Magic V3 9.2mm Edge KV · Apple Titanium Macro',
    },
  },
  {
    index: '02',
    conclusion: {
      zh: '节拍拆条：Keynote 叙事直连会后社媒与商详',
      en: 'Modular Beats: Keynote Clips Built for Cutdowns',
    },
    painAction: {
      zh: '痛点：长发布会与电商转化脱节，用户不愿读长参数。动作：按“直觉破题 → 工程自证 → 实拍切片”分段拍摄，单段即可直接嵌入首屏商详。',
      en: 'Gap: Long keynotes fail to convert PDP traffic. Action: Shoot modular proof beats that drop straight into above-the-fold PDPs and vertical social.',
    },
    source: {
      zh: '出处观察：IFA 柏林三段式节奏 · Unpacked 场景演示拆条',
      en: 'Ref: IFA Berlin 3-Act Cadence · Unpacked Scenario Vignettes',
    },
  },
  {
    index: '03',
    conclusion: {
      zh: '母版分层：总部锁 3D 底座，区域 48h 换信息层',
      en: 'Layered Masters: Lock 3D Base, Swap Regional Layer',
    },
    painAction: {
      zh: '痛点：跨区域重复建棚与渲染拖垮预算和窗口期。动作：统一输出无字母版 + 30% 欧语膨胀安全区 + 独立权益分层，守住审美与效率平衡。',
      en: 'Gap: Duplicated regional CGI blows budgets. Action: Deliver text-free 3D masters with 30% copy-expansion safe zones and modular offer layers.',
    },
    source: {
      zh: '出处观察：Magic V3 中欧同母版双轨 · Galaxy 48h 区域分层包',
      en: 'Ref: Magic V3 CN-EU Shared Master · Galaxy 48h Regional Pack',
    },
  },
];

const BOM_ITEMS: BomItem[] = [
  {
    id: 'bom-id',
    code: 'AST-01',
    name: {
      zh: '核心技术 ID 爆炸图 & CMFP 材质 3D 渲染包',
      en: 'Core ID Exploded View & CMFP 3D Render Kit',
    },
    stage: 'tease',
    stageLabel: { zh: '资料与卖点', en: 'Brief & Specs' },
    window: 'T-120→T-90',
    tiers: ['flagship', 'core'],
    owner: { zh: '3D 制作方 + ID/研发', en: '3D Studio + ID/R&D' },
    governanceTag: { zh: '3D 底座可跨 SKU 复用', en: 'Modular 3D Reuse' },
    defaultChecked: true,
  },
  {
    id: 'bom-kv',
    code: 'AST-02',
    name: {
      zh: '全球统一主视觉 KV（16:9 / 9:16 / 3:4 / 超宽巨幕母版）',
      en: 'Global Hero KV Master (16:9 / 9:16 / 3:4 / Ultra-Wide)',
    },
    stage: 'tease',
    stageLabel: { zh: '策划定调', en: 'Creative Lock' },
    window: 'T-90→T-60',
    tiers: ['flagship', 'core'],
    owner: { zh: '品牌创意 + 平面团队', en: 'Brand Creative + Graphic' },
    governanceTag: { zh: '文案/脚标独立分层', en: 'Layered Copy & Legal' },
    defaultChecked: true,
  },
  {
    id: 'bom-tvc',
    code: 'AST-03',
    name: {
      zh: '旗舰 60s 主 TVC + 15s/6s 社媒竖屏切片（中英双轨）',
      en: '60s Hero TVC + 15s/6s Vertical Social Cuts (CN/EN)',
    },
    stage: 'launch',
    stageLabel: { zh: '拍摄制作', en: 'Production' },
    window: 'T-90→T-45',
    tiers: ['flagship'],
    owner: { zh: '一级影视制作方 + 导演', en: 'Tier-1 Production House' },
    governanceTag: { zh: 'AI 分镜前置锁版', en: 'AI Pre-Viz Locked' },
    defaultChecked: true,
  },
  {
    id: 'bom-feature',
    code: 'AST-04',
    name: {
      zh: '外观片 & 核心卖点实拍对比短切片（嵌入商详首屏）',
      en: 'Industrial Design Film & Real-World Proof Clips',
    },
    stage: 'launch',
    stageLabel: { zh: '拍摄制作', en: 'Production' },
    window: 'T-75→T-45',
    tiers: ['flagship', 'core'],
    owner: { zh: '产品策划 + 棚拍/实测组', en: 'Product GTM + Shoot Team' },
    governanceTag: { zh: '5 秒直观验证核心卖点', en: '5s Visual Proof' },
    defaultChecked: true,
  },
  {
    id: 'bom-web',
    code: 'AST-05',
    name: {
      zh: '品牌官网 4K 交互产品页 & 无修实拍样张验证区',
      en: 'Official 4K Product Web Page & Raw Sample Gallery',
    },
    stage: 'launch',
    stageLabel: { zh: '审校上线', en: 'QA & Launch' },
    window: 'T-45→T-15',
    tiers: ['flagship'],
    owner: { zh: '官网前端 + 视觉设计', en: 'Web Dev + Visual Design' },
    governanceTag: { zh: 'CN / Global 双站同频', en: 'CN & Global Sync' },
    defaultChecked: true,
  },
  {
    id: 'bom-pdp',
    code: 'AST-06',
    name: {
      zh: '全渠道电商商详（小米商城/有品/京东/天猫 + 透明配件总价卡）',
      en: 'Omnichannel PDPs (Xiaomi Mall/Youpin/JD/Tmall + Bundle Card)',
    },
    stage: 'convert',
    stageLabel: { zh: '转化承接', en: 'Convert' },
    window: 'T-60→T-30',
    tiers: ['flagship', 'core'],
    owner: { zh: '电商视觉 + 运营/法务', en: 'E-Comm Design + Legal' },
    governanceTag: { zh: '模板化 Brief 一次过审', en: '1st-Pass Brief QA' },
    defaultChecked: true,
  },
  {
    id: 'bom-ooh',
    code: 'AST-07',
    name: {
      zh: '海外 Global 物料包、M310 区域本地化及欧洲/东南亚干道 OOH',
      en: 'Global Launch Kit, Regional Localization & EU/SEA OOH',
    },
    stage: 'convert',
    stageLabel: { zh: '全球落地', en: 'Global Rollout' },
    window: 'T-45→T-15',
    tiers: ['flagship'],
    owner: { zh: '英文 Brief + 海外区域团队', en: 'EN Brief + Regional GTM' },
    governanceTag: { zh: '30% 欧语膨胀安全区', en: '30% Copy Safe Zone' },
    defaultChecked: false,
  },
  {
    id: 'bom-pack',
    code: 'AST-08',
    name: {
      zh: '系列视觉规范手册（十大印记 + CIS）& 包材高清专色工艺文件',
      en: 'Series Visual Standards (CIS) & Print-Ready Packaging Art',
    },
    stage: 'convert',
    stageLabel: { zh: '规范锁版', en: 'Spec Lock' },
    window: 'T-90→T-30',
    tiers: ['flagship', 'core'],
    owner: { zh: '视觉规范 + 采购/包材链', en: 'Standards + Packaging' },
    governanceTag: { zh: 'TTM T-30 终版冻结', en: 'T-30 Final Freeze' },
    defaultChecked: true,
  },
];

const QA_CHECKPOINTS: QaCheckpoint[] = [
  {
    id: 'qa-cmfp',
    gate: { zh: 'Gate 01 · 设计审（CMFP 与 CIS）', en: 'Gate 01 · Design Audit (CMFP & CIS)' },
    title: {
      zh: '金属/玻璃/机身材质与真机打样一致 + 品牌十大印记校验',
      en: 'Render CMFP Fidelity vs. Physical Sample & CIS Compliance',
    },
    criterion: {
      zh: '暗调光影下机身接缝、镜头镀膜、字阶与色彩严格遵循统一视觉规范，杜绝塑料感渲染失真。',
      en: 'Seams, lens coating, type scale & color match production samples and unified CIS guidelines.',
    },
    severity: 'P0',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-tech',
    gate: { zh: 'Gate 02 · 技术审（参数与实拍一致）', en: 'Gate 02 · Tech Audit (Spec Accuracy)' },
    title: {
      zh: '「能演示 vs 能承诺」技术边界与实验室实测脚标核验',
      en: 'Demo vs. Promise Technical Boundary & Lab Footnote Check',
    },
    criterion: {
      zh: '所有画质、续航、广角与双摄对比均由研发复核并标注照度/车速等实测条件，零参数误标。',
      en: 'Every optical, battery, or FOV claim is R&D-verified with exact lab test footnotes.',
    },
    severity: 'P0',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-legal',
    gate: { zh: 'Gate 03 · 法务审（海内外合规红线）', en: 'Gate 03 · Legal Audit (CN & Global)' },
    title: {
      zh: '绝对化用语、专利/肖像/音乐授权与海外区域法规校验',
      en: 'Ad-Law Claims, IP/Talent/Music Rights & Regional Compliance',
    },
    criterion: {
      zh: '国内广告法与海外欧洲/东南亚合规前置审校，守住「拾柴」五道审核一次过审率（93.37 标杆）。',
      en: 'Clears domestic & overseas compliance upfront to sustain first-pass approval (93.37 benchmark).',
    },
    severity: 'P0',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-safety',
    gate: { zh: 'Gate 04 · 安全审（场景与隐私规范）', en: 'Gate 04 · Safety & Privacy Audit' },
    title: {
      zh: '车载驾驶安全画面、安防隐私合规与多比例安全裁切区检查',
      en: 'Driving Safety, Privacy Visuals & Multi-Ratio Crop Safety',
    },
    criterion: {
      zh: '规避行车遮挡视线/危险驾驶示意；英文与欧语长文案膨胀 30% 后不遮挡机身主体与安全提示。',
      en: 'Zero unsafe driving visuals; 30% European copy expansion never obscures hardware or safety notes.',
    },
    severity: 'P1',
    defaultStatus: 'pass',
  },
  {
    id: 'qa-launch',
    gate: { zh: 'Gate 05 · 上市审（转化与包材终端）', en: 'Gate 05 · Launch Readiness Audit' },
    title: {
      zh: '首屏 5 秒卖点验证、透明配件总价卡与 300dpi 包材终稿',
      en: '5-Second PDP Proof, Transparent Bundle Pricing & 300dpi Print',
    },
    criterion: {
      zh: '对比短切片直接嵌入卖点旁、配件总价一屏说清；包材转曲无缺字，官网 4K 物料分级压缩秒开。',
      en: 'Proof clips embedded beside claims, bundle cost clear, outlined 300dpi print & fast 4K web assets.',
    },
    severity: 'P1',
    defaultStatus: 'pass',
  },
];

const VENDOR_BIDS: VendorBid[] = [
  {
    id: 'vendor-a',
    name: {
      zh: '供应商 A · 战略一级影视/3D 厂牌',
      en: 'Vendor A · Tier-1 Film & 3D Studio',
    },
    positioning: {
      zh: '顶级光学材质与发布会大片水准',
      en: 'Keynote-grade industrial & optical craft',
    },
    quoteRender: 42,
    quoteFilm: 118,
    quoteKvGlobal: 28,
    scores: { craft: 96, budget: 70, speed: 84, global: 95 },
    leadDays: 38,
    note: {
      zh: '适合 S 级全球旗舰主盘，亦可作为高优先级熔断兜底方。',
      en: 'Ideal for S-tier global flagships and high-priority failover.',
    },
  },
  {
    id: 'vendor-b',
    name: {
      zh: '供应商 B · 消费科技垂直高复用团队',
      en: 'Vendor B · Consumer Tech Modular Team',
    },
    positioning: {
      zh: '擅长 3D 底座复用与双 SKU 并行控本',
      en: 'Modular 3D reuse & tight twin-SKU budgets',
    },
    quoteRender: 26,
    quoteFilm: 74,
    quoteKvGlobal: 19,
    scores: { craft: 87, budget: 94, speed: 90, global: 84 },
    leadDays: 30,
    note: {
      zh: '1.3× 预算双发与常规主力款综合性价比最优。',
      en: 'Best ROI for 1.3x twin-SKU launches and core lineup rollouts.',
    },
  },
  {
    id: 'vendor-c',
    name: {
      zh: '供应商 C · 敏捷全案执行制作方',
      en: 'Vendor C · Agile Rapid-Turnaround Agency',
    },
    positioning: {
      zh: '多线并行压期冲刺与社媒高频延展',
      en: 'Compressed sprints & high-volume social kits',
    },
    quoteRender: 24,
    quoteFilm: 68,
    quoteKvGlobal: 22,
    scores: { craft: 79, budget: 88, speed: 96, global: 78 },
    leadDays: 22,
    note: {
      zh: '适合大促节点/压期加急延展，P0 材质需前置盯审。',
      en: 'Strong for compressed promos; requires strict P0 CMFP gating.',
    },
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
    label: { zh: 'S 级全球旗舰（重质感）', en: 'S-Tier Flagship (Craft)' },
    weights: { craft: 0.4, budget: 0.2, speed: 0.15, global: 0.25 },
  },
  budget: {
    label: { zh: '双 SKU 复用（重控本）', en: 'Twin-SKU Reuse (Budget)' },
    weights: { craft: 0.25, budget: 0.4, speed: 0.2, global: 0.15 },
  },
  speed: {
    label: { zh: '提前压期（重交付）', en: 'Pull-In Crunch (Speed)' },
    weights: { craft: 0.25, budget: 0.2, speed: 0.4, global: 0.15 },
  },
};

export function FlagshipLaunchPlaybook({ lang }: FlagshipLaunchPlaybookProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('benchmark');
  const [studyViewMode, setStudyViewMode] = useState<StudyViewMode>('panorama');
  const [selectedBrand, setSelectedBrand] = useState<BrandKey>('honor');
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

  const activeStudy =
    LAUNCH_FIELD_STUDIES.find((b) => b.id === selectedBrand) ??
    LAUNCH_FIELD_STUDIES[0];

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
        ? `【旗舰发布观察笔记与上市物料工作台 — 黄友情 Aurora】\n1. 标杆发布观察：荣耀 Magic V3（9.2mm 侧边刃口 KV / 三段式 IFA Keynote / 中欧同母版）× Apple iPhone 15/16 Pro（材质微距 ID 与无文字损耗 OOH）× Samsung Galaxy S24/Z Fold6（Unpacked 场景拆条与 48h 区域分层包）\n2. 上市物料清单：${bomProgress.total} 项核心资产（已勾选 ${bomProgress.done}/${bomProgress.total}）\n3. 视觉验收红线：5 大 Gate（含 P0 材质 ΔE≤2.0 与「能演示 vs 能承诺」法务红线）\n4. 供应商比价模板：支持按质感/控本/压期三档权重自动算分与熔断备选`
        : `[Flagship Launch Field Notes & Asset Workbench — Aurora Huang]\n1. Launch Studies: HONOR Magic V3 (9.2mm edge KV / 3-act IFA keynote / shared CN-EU master) × Apple iPhone 15/16 Pro (macro material ID & text-free OOH) × Samsung Galaxy S24/Z Fold6 (modular scenario cuts & 48h regional packs)\n2. Asset BOM: ${bomProgress.total} deliverables (${bomProgress.done}/${bomProgress.total} ready)\n3. Visual QA Gates: 5 checkpoints incl. P0 CMFP accuracy & Demo-vs-Promise compliance\n4. Vendor Bid Matrix: Weighted auto-scoring across Craft / Budget / Speed presets`;

    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Fallback ignored gracefully
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { id: WorkbenchTab; index: string; label: BiText; icon: typeof BookOpen }[] = [
    {
      id: 'benchmark',
      index: '01',
      label: { zh: '旗舰发布研究', en: 'Launch Field Study' },
      icon: BookOpen,
    },
    {
      id: 'bom',
      index: '02',
      label: { zh: '上市物料清单', en: 'Launch Asset BOM' },
      icon: Layers,
    },
    {
      id: 'qa',
      index: '03',
      label: { zh: '视觉验收表', en: 'Visual QA Gates' },
      icon: ShieldCheck,
    },
    {
      id: 'vendor',
      index: '04',
      label: { zh: '供应商比价模板', en: 'Vendor Bid Matrix' },
      icon: Scale,
    },
  ];

  return (
    <section
      id="launch-study"
      className="gallery-mist-band scroll-mt-[66px] border-t border-[#E6EDF6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Two-Tone Editorial Header + Copy Utility */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
              04 · LAUNCH FIELD NOTES & WORKBENCH
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#12151C]">
              {lang === 'zh' ? (
                <>
                  旗舰发布研究观察与
                  <span className="text-[#D4830A]">上市标准化工作台</span>
                </>
              ) : (
                <>
                  Flagship Launch Research &{' '}
                  <span className="text-[#D4830A]">Interactive Workbench</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[#525D70]">
              {lang === 'zh'
                ? '以一线创意经理的研究视角记录荣耀 Magic V3、Apple 与三星具体代际发布（KV 语法、Keynote 节奏、区域落地），并将上市物料清单、视觉验收与比价模板做成可交互演练工具。'
                : 'A practitioner’s field notebook studying HONOR Magic V3, Apple & Samsung launches (KV syntax, Keynote cadence, regional rollout), paired with interactive BOM, QA, and vendor bid tools.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyPlaybook}
            className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-4 text-xs font-semibold text-[#12151C] shadow-xs transition-all duration-200 hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '已复制研究摘要' : 'Copied Summary'}</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '复制模板框架' : 'Copy Framework'}</span>
              </>
            )}
          </button>
        </div>

        {/* 4-Module Segmented Switcher */}
        <div
          role="tablist"
          aria-label={
            lang === 'zh'
              ? '切换旗舰上市方法论交互模块'
              : 'Switch launch methodology modules'
          }
          className="mt-8 inline-flex w-full flex-wrap items-center gap-1 rounded-[22px] border border-[#E6EDF6] bg-[#F3F7FD] p-1.5 sm:w-fit sm:rounded-full"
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
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#12151C] text-white shadow-[0_8px_20px_-10px_rgba(18,21,28,0.45)]'
                    : 'text-[#525D70] hover:bg-white/80 hover:text-[#12151C]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                  }`}
                >
                  {tab.index}
                </span>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Workbench Canvas */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {/* MODULE 01: Interactive Panorama/Deep Comparison + 3-Col Judgment Cards */}
            {activeTab === 'benchmark' && (
              <motion.div
                key="wb-benchmark"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* Upper Interactive Comparison Card */}
                <div className="gallery-card overflow-hidden rounded-[26px] p-5 sm:p-7">
                  {/* Dual View Mode Switcher: Panorama Compare vs. Single Deep-Dive */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EDF6] pb-5">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                        {lang === 'zh'
                          ? 'CONCRETE LAUNCH OBSERVATIONS · 研究视角'
                          : 'CONCRETE LAUNCH OBSERVATIONS · RESEARCH POSTURE'}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#12151C]">
                        {lang === 'zh'
                          ? '三代代表旗舰的 KV 语法、Keynote 节奏与区域落地拆解'
                          : 'KV Grammar, Keynote Cadence & Regional Rollout Across 3 Flagships'}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1">
                      <button
                        type="button"
                        onClick={() => setStudyViewMode('panorama')}
                        className={`min-h-[34px] rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          studyViewMode === 'panorama'
                            ? 'bg-[#12151C] text-white'
                            : 'text-[#525D70] hover:text-[#12151C]'
                        }`}
                      >
                        {lang === 'zh' ? '全景对比' : 'Panorama Compare'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStudyViewMode('deep')}
                        className={`min-h-[34px] rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          studyViewMode === 'deep'
                            ? 'bg-[#12151C] text-white'
                            : 'text-[#525D70] hover:text-[#12151C]'
                        }`}
                      >
                        {lang === 'zh' ? '单项深拆' : 'Single Deep-Dive'}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {studyViewMode === 'panorama' ? (
                      <motion.div
                        key="view-panorama"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5"
                      >
                        {/* Desktop Panorama Matrix */}
                        <div className="hidden overflow-hidden rounded-[20px] border border-[#E6EDF6] md:block">
                          <table className="w-full border-collapse text-left">
                            <thead>
                              <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF]">
                                <th className="w-[16%] px-5 py-4 font-mono text-[11px] font-semibold text-[#7D889B] uppercase">
                                  {lang === 'zh' ? '观察维度' : 'Dimension'}
                                </th>
                                {LAUNCH_FIELD_STUDIES.map((study, idx) => (
                                  <th key={study.id} className="w-[28%] px-5 py-4">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedBrand(study.id);
                                        setStudyViewMode('deep');
                                      }}
                                      className="group text-left"
                                    >
                                      <span className="font-mono text-[10.5px] font-semibold text-[#D4830A] tabular-nums">
                                        STUDY 0{idx + 1}
                                      </span>
                                      <p className="mt-0.5 text-sm font-extrabold text-[#12151C] transition-colors group-hover:text-[#1449B8]">
                                        {study.brand[lang]}
                                      </p>
                                      <p className="mt-0.5 text-[11.5px] font-normal text-[#7D889B]">
                                        {study.edition[lang]}
                                      </p>
                                    </button>
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E6EDF6] text-[13.5px] leading-[1.72] text-[#4A5568]">
                              <tr>
                                <td className="bg-[#F7FAFF]/50 px-5 py-4 align-top font-semibold text-[#12151C]">
                                  {lang === 'zh' ? '主 KV 与 ID 语法' : 'KV & ID Syntax'}
                                </td>
                                {LAUNCH_FIELD_STUDIES.map((study) => (
                                  <td key={study.id} className="px-5 py-4 align-top">
                                    {study.kvSummaryShort[lang]}
                                  </td>
                                ))}
                              </tr>
                              <tr>
                                <td className="bg-[#F7FAFF]/50 px-5 py-4 align-top font-semibold text-[#12151C]">
                                  {lang === 'zh' ? 'Keynote 节奏' : 'Keynote Cadence'}
                                </td>
                                {LAUNCH_FIELD_STUDIES.map((study) => (
                                  <td key={study.id} className="px-5 py-4 align-top">
                                    {study.keynoteSummaryShort[lang]}
                                  </td>
                                ))}
                              </tr>
                              <tr>
                                <td className="bg-[#F7FAFF]/50 px-5 py-4 align-top font-semibold text-[#12151C]">
                                  {lang === 'zh' ? '区域落地策略' : 'Regional Rollout'}
                                </td>
                                {LAUNCH_FIELD_STUDIES.map((study) => (
                                  <td key={study.id} className="px-5 py-4 align-top">
                                    {study.regionalSummaryShort[lang]}
                                  </td>
                                ))}
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Mobile (<768px) Stacked Study Cards */}
                        <div className="space-y-3.5 md:hidden">
                          {LAUNCH_FIELD_STUDIES.map((study, idx) => (
                            <div
                              key={study.id}
                              className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-4"
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="text-base font-extrabold text-[#12151C]">
                                  {study.brand[lang]}
                                </span>
                                <span className="font-mono text-[11px] font-semibold text-[#D4830A] tabular-nums">
                                  0{idx + 1}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs font-medium text-[#1449B8]">
                                {study.edition[lang]}
                              </p>
                              <div className="mt-3 space-y-2 text-[13px] leading-[1.7] text-[#4A5568]">
                                <p>
                                  <strong className="text-[#12151C]">KV：</strong>
                                  {study.kvSummaryShort[lang]}
                                </p>
                                <p>
                                  <strong className="text-[#12151C]">Keynote：</strong>
                                  {study.keynoteSummaryShort[lang]}
                                </p>
                                <p>
                                  <strong className="text-[#12151C]">
                                    {lang === 'zh' ? '区域：' : 'Regional: '}
                                  </strong>
                                  {study.regionalSummaryShort[lang]}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedBrand(study.id);
                                  setStudyViewMode('deep');
                                }}
                                className="mt-3 text-xs font-semibold text-[#1449B8]"
                              >
                                {lang === 'zh' ? '展开完整观察笔记 →' : 'Read Full Notes →'}
                              </button>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="view-deep"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 space-y-5"
                      >
                        {/* 3-Brand Selector Row */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {LAUNCH_FIELD_STUDIES.map((study, idx) => {
                            const isActive = study.id === activeStudy.id;
                            return (
                              <button
                                key={study.id}
                                type="button"
                                onClick={() => setSelectedBrand(study.id)}
                                aria-pressed={isActive}
                                className={`rounded-[18px] border p-4 text-left transition-all duration-200 active:scale-95 ${
                                  isActive
                                    ? 'border-[#12151C] bg-[#12151C] text-white'
                                    : 'border-[#E6EDF6] bg-[#F7FAFF] text-[#12151C] hover:border-[#C8D8EE] hover:bg-white'
                                }`}
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-base font-extrabold">
                                    {study.brand[lang]}
                                  </span>
                                  <span
                                    className={`font-mono text-[10.5px] font-semibold tabular-nums ${
                                      isActive ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                                    }`}
                                  >
                                    0{idx + 1}
                                  </span>
                                </div>
                                <p
                                  className={`mt-1 text-xs font-medium ${
                                    isActive ? 'text-white/90' : 'text-[#1449B8]'
                                  }`}
                                >
                                  {study.edition[lang]}
                                </p>
                                <p
                                  className={`mt-1.5 text-[11.5px] leading-relaxed ${
                                    isActive ? 'text-white/65' : 'text-[#7D889B]'
                                  }`}
                                >
                                  {study.tag[lang]}
                                </p>
                              </button>
                            );
                          })}
                        </div>

                        {/* 3-Column Detailed Observation Breakdown */}
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                          <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
                            <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                              {lang === 'zh'
                                ? '01 · 某代 KV 与 ID 图语法'
                                : '01 · KV & ID GRAMMAR'}
                            </p>
                            <p className="mt-2.5 text-[14px] leading-[1.78] text-[#4A5568]">
                              {activeStudy.kvGrammar[lang]}
                            </p>
                          </div>

                          <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
                            <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                              {lang === 'zh'
                                ? '02 · KEYNOTE 叙事节奏'
                                : '02 · KEYNOTE CADENCE'}
                            </p>
                            <p className="mt-2.5 text-[14px] leading-[1.78] text-[#4A5568]">
                              {activeStudy.keynoteCadence[lang]}
                            </p>
                          </div>

                          <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
                            <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                              {lang === 'zh'
                                ? '03 · 区域落地与母版复用'
                                : '03 · REGIONAL ROLLOUT'}
                            </p>
                            <p className="mt-2.5 text-[14px] leading-[1.78] text-[#4A5568]">
                              {activeStudy.regionalRollout[lang]}
                            </p>
                          </div>
                        </div>

                        {/* Field Note Summary Strip */}
                        <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#DCE6F5] bg-[#F3F7FD] p-5 sm:flex-row sm:items-center">
                          <div className="max-w-2xl">
                            <p className="font-mono text-[11px] font-semibold text-[#D4830A] uppercase">
                              {lang === 'zh'
                                ? '研究笔记 · 可迁移至上市物料统筹'
                                : 'FIELD NOTE · TRANSFERABLE TAKEAWAY'}
                            </p>
                            <p className="mt-1.5 text-[14px] font-semibold leading-[1.72] text-[#12151C]">
                              {activeStudy.studyNote[lang]}
                            </p>
                          </div>

                          <p className="text-xs font-medium text-[#525D70]">
                            {activeStudy.observedAssets.map((a, idx) => (
                              <span key={a.en}>
                                <span className="text-[#12151C]">{a[lang]}</span>
                                {idx < activeStudy.observedAssets.length - 1 && (
                                  <span className="mx-2 text-[#C8D8EE]">·</span>
                                )}
                              </span>
                            ))}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Lower Zone: 3 Equal-Height White Judgment Cards */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {JUDGMENT_CARDS.map((card) => (
                    <article
                      key={card.index}
                      className="gallery-card gallery-card-hover flex flex-col justify-between rounded-[24px] p-6"
                    >
                      <div>
                        <span className="font-mono text-sm font-bold text-[#D4830A] tabular-nums">
                          {card.index}
                        </span>
                        <h4 className="mt-2.5 text-[16px] font-extrabold leading-snug tracking-[-0.02em] text-[#12151C]">
                          {card.conclusion[lang]}
                        </h4>
                        <p className="mt-2.5 text-[13.5px] leading-[1.74] text-[#525D70]">
                          {card.painAction[lang]}
                        </p>
                      </div>
                      <p className="mt-5 border-t border-[#E6EDF6] pt-3.5 font-mono text-[11px] text-[#7D889B]">
                        {card.source[lang]}
                      </p>
                    </article>
                  ))}
                </div>
              </motion.div>
            )}

            {/* MODULE 02: Interactive Launch Asset BOM */}
            {activeTab === 'bom' && (
              <motion.div
                key="wb-bom"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="gallery-card overflow-hidden rounded-[26px] p-5 sm:p-7"
              >
                {/* Controls & Live Readiness Counter */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EDF6] pb-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1">
                      {(
                        [
                          {
                            id: 'flagship',
                            label: { zh: 'S 级全球旗舰（120天全套）', en: 'S-Tier Global (T-120 Full)' },
                          },
                          {
                            id: 'core',
                            label: { zh: '长尾/常规款（20+ 模板包）', en: 'Long-Tail / Core (Templated)' },
                          },
                        ] as const
                      ).map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSkuTier(tier.id)}
                          className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                            skuTier === tier.id
                              ? 'bg-[#12151C] text-white'
                              : 'text-[#525D70] hover:text-[#12151C]'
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
                          className={`min-h-[32px] rounded-full border px-3.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                            bomStage === st.id
                              ? 'border-[#1449B8] bg-[#1449B8] text-white'
                              : 'border-[#E6EDF6] bg-white text-[#525D70] hover:border-[#C8D8EE] hover:text-[#12151C]'
                          }`}
                        >
                          {st.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                    <span className="text-[#525D70]">
                      {lang === 'zh' ? '齐套进度' : 'READINESS'}{' '}
                      <strong className="text-[#12151C]">
                        {bomProgress.done}/{bomProgress.total}
                      </strong>
                    </span>
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E6EDF6]">
                      <div
                        className="h-full rounded-full bg-[#1449B8] transition-all duration-300"
                        style={{ width: `${bomProgress.pct}%` }}
                      />
                    </div>
                    <span className="font-bold text-[#1449B8]">
                      {bomProgress.pct}%
                    </span>
                  </div>
                </div>

                {/* Interactive BOM Checklist Rows */}
                <div className="mt-4 divide-y divide-[#E6EDF6] overflow-hidden rounded-[20px] border border-[#E6EDF6]">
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
                        className="grid w-full grid-cols-1 gap-2 bg-white px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[#F7FAFF] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-5"
                      >
                        <div className="flex items-center gap-3 sm:col-span-6">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              isChecked
                                ? 'border-[#1449B8] bg-[#1449B8] text-white'
                                : 'border-[#C8D8EE] bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="font-mono text-[10.5px] font-semibold text-[#D4830A] tabular-nums">
                              {item.code} · {item.stageLabel[lang]} · {item.window}
                            </span>
                            <p
                              className={`mt-0.5 text-[13.5px] font-semibold ${
                                isChecked ? 'text-[#12151C]' : 'text-[#7D889B]'
                              }`}
                            >
                              {item.name[lang]}
                            </p>
                          </div>
                        </div>

                        <div className="pl-8 text-xs text-[#525D70] sm:col-span-3 sm:pl-0">
                          {item.owner[lang]}
                        </div>

                        <div className="pl-8 sm:col-span-3 sm:pl-0 sm:text-right">
                          <span className="font-mono text-[11px] font-semibold text-[#1449B8]">
                            {item.governanceTag[lang]}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* MODULE 03: Interactive Visual QA Gates */}
            {activeTab === 'qa' && (
              <motion.div
                key="wb-qa"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="gallery-card overflow-hidden rounded-[26px] p-5 sm:p-7"
              >
                {/* Live QA Gate Status Banner */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-4 rounded-[18px] border p-4 sm:px-5 ${
                    qaSummary.p0Blocked
                      ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]'
                      : 'border-[#DCE6F5] bg-[#F3F7FD] text-[#12151C]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {qaSummary.p0Blocked ? (
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#1449B8]"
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
                      <p className="mt-0.5 text-xs opacity-80">
                        {lang === 'zh'
                          ? '点击下方任意检查项的「通过 / 驳回」按钮，模拟真实审校红线触发逻辑。'
                          : 'Toggle any gate below between Pass and Rework to simulate real P0 launch-hold governance.'}
                      </p>
                    </div>
                  </div>

                  <div className="font-mono text-sm font-bold text-[#1449B8] tabular-nums">
                    {qaSummary.passed}/{qaSummary.total} ({qaSummary.pct}%)
                  </div>
                </div>

                {/* 5 Interactive QA Rows */}
                <div className="mt-4 divide-y divide-[#E6EDF6] overflow-hidden rounded-[20px] border border-[#E6EDF6]">
                  {QA_CHECKPOINTS.map((cp) => {
                    const isPass = qaStatus[cp.id] === 'pass';
                    return (
                      <div
                        key={cp.id}
                        className="flex flex-col justify-between gap-3 bg-white p-4 sm:flex-row sm:items-center sm:px-5"
                      >
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                            <span
                              className={`font-bold ${
                                cp.severity === 'P0'
                                  ? 'text-[#DC2626]'
                                  : 'text-[#D4830A]'
                              }`}
                            >
                              {cp.severity}
                            </span>
                            <span aria-hidden="true" className="text-[#C8D8EE]">
                              ·
                            </span>
                            <span className="text-[#7D889B]">{cp.gate[lang]}</span>
                          </div>
                          <p className="mt-1 text-sm font-bold text-[#12151C]">
                            {cp.title[lang]}
                          </p>
                          <p className="mt-1 text-xs leading-[1.68] text-[#525D70]">
                            {cp.criterion[lang]}
                          </p>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setQaStatus((prev) => ({
                                ...prev,
                                [cp.id]: 'pass',
                              }))
                            }
                            className={`min-h-[32px] rounded-full px-3.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                              isPass
                                ? 'bg-[#1449B8] text-white'
                                : 'text-[#525D70] hover:text-[#12151C]'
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
                            className={`min-h-[32px] rounded-full px-3.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                              !isPass
                                ? 'bg-[#DC2626] text-white'
                                : 'text-[#525D70] hover:text-[#12151C]'
                            }`}
                          >
                            {lang === 'zh' ? '驳回返工' : 'Rework'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* MODULE 04: Interactive Weighted Vendor Bid Comparison */}
            {activeTab === 'vendor' && (
              <motion.div
                key="wb-vendor"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="gallery-card overflow-hidden rounded-[26px] p-5 sm:p-7"
              >
                {/* Weight Preset Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EDF6] pb-5">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                      {lang === 'zh'
                        ? '5-POINT VENDOR TIERING · 5 分制双轨选商与熔断模拟'
                        : '5-POINT VENDOR TIERING & FAILOVER SIMULATOR'}
                    </p>
                    <p className="mt-1 text-xs text-[#525D70]">
                      {lang === 'zh'
                        ? '切换不同上市场景权重，实时重算候选制作方综合分（实战控本参考：X800 以 17.5 万完成 18 图素 + 4 短片 + 双详情）。'
                        : 'Switch launch priority presets to re-rank candidate studios (lean benchmark: X800 delivered 18 renders + 4 films + 2 PDPs at 175K RMB).'}
                    </p>
                  </div>

                  <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1">
                    {(['craft', 'budget', 'speed'] as const).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setWeightPreset(preset)}
                        className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          weightPreset === preset
                            ? 'bg-[#12151C] text-white'
                            : 'text-[#525D70] hover:text-[#12151C]'
                        }`}
                      >
                        {WEIGHT_CONFIG[preset].label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desktop 4-Col Vendor Bid Matrix */}
                <div className="mt-5 hidden overflow-hidden rounded-[20px] border border-[#E6EDF6] md:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                        <th className="w-[30%] px-5 py-3.5">
                          {lang === 'zh' ? '候选供应商' : 'Candidate Studio'}
                        </th>
                        <th className="w-[24%] px-4 py-3.5">
                          {lang === 'zh'
                            ? '分项报价（万 RMB）'
                            : 'Itemized Bid (10K RMB)'}
                        </th>
                        <th className="w-[28%] px-4 py-3.5">
                          {lang === 'zh' ? '四维评分与排期' : '4-Dim Scores & Lead'}
                        </th>
                        <th className="w-[18%] px-5 py-3.5 text-right">
                          {lang === 'zh' ? '加权总分' : 'Weighted Score'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EDF6] text-xs">
                      {rankedVendors.map((v, rankIdx) => {
                        const isTop = rankIdx === 0;
                        return (
                          <tr
                            key={v.id}
                            className={isTop ? 'bg-[#F3F7FD]/70' : 'bg-white'}
                          >
                            <td className="px-5 py-4 align-top">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                                  #{rankIdx + 1}
                                </span>
                                <span className="text-[13.5px] font-bold text-[#12151C]">
                                  {v.name[lang]}
                                </span>
                              </div>
                              <p className="mt-1 text-[#525D70]">
                                {v.positioning[lang]}
                              </p>
                              <p className="mt-1.5 text-[11.5px] text-[#7D889B]">
                                {v.note[lang]}
                              </p>
                            </td>
                            <td className="px-4 py-4 align-top font-mono text-[#4A5568] tabular-nums">
                              <p>
                                ID/3D: ¥{v.quoteRender}W · TVC: ¥{v.quoteFilm}W
                              </p>
                              <p className="mt-1">
                                KV/OOH: ¥{v.quoteKvGlobal}W
                              </p>
                              <p className="mt-2 font-bold text-[#12151C]">
                                {lang === 'zh' ? '合计' : 'Total'}: ¥
                                {v.totalQuote}W
                              </p>
                            </td>
                            <td className="px-4 py-4 align-top font-mono text-[#525D70] tabular-nums">
                              <p>
                                {lang === 'zh' ? '质感' : 'Craft'}{' '}
                                <strong className="text-[#12151C]">
                                  {v.scores.craft}
                                </strong>{' '}
                                · {lang === 'zh' ? '控本' : 'Cost'}{' '}
                                <strong className="text-[#12151C]">
                                  {v.scores.budget}
                                </strong>
                              </p>
                              <p className="mt-1">
                                {lang === 'zh' ? '速度' : 'Speed'}{' '}
                                <strong className="text-[#12151C]">
                                  {v.scores.speed}
                                </strong>{' '}
                                · {lang === 'zh' ? '全球' : 'Global'}{' '}
                                <strong className="text-[#12151C]">
                                  {v.scores.global}
                                </strong>
                              </p>
                              <p className="mt-2 text-[#7D889B]">
                                {lang === 'zh'
                                  ? `预计周期：${v.leadDays} 天`
                                  : `Lead time: ${v.leadDays}d`}
                              </p>
                            </td>
                            <td className="px-5 py-4 text-right align-top">
                              <span className="font-mono text-2xl font-extrabold text-[#1449B8] tabular-nums">
                                {v.weightedScore}
                              </span>
                              {isTop && (
                                <p className="mt-1 font-mono text-[10.5px] font-semibold text-[#D4830A]">
                                  {lang === 'zh' ? '当前场景首选' : 'TOP PICK'}
                                </p>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile (<768px) Stacked Vendor Cards */}
                <div className="mt-5 space-y-3.5 md:hidden">
                  {rankedVendors.map((v, rankIdx) => (
                    <div
                      key={v.id}
                      className={`rounded-[20px] border p-4 ${
                        rankIdx === 0
                          ? 'border-[#1449B8]/40 bg-[#F3F7FD]'
                          : 'border-[#E6EDF6] bg-white'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#12151C]">
                          #{rankIdx + 1} · {v.name[lang]}
                        </span>
                        <span className="font-mono text-xl font-extrabold text-[#1449B8] tabular-nums">
                          {v.weightedScore}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#525D70]">
                        {v.positioning[lang]}
                      </p>
                      <p className="mt-2.5 font-mono text-[11.5px] text-[#12151C] tabular-nums">
                        {lang === 'zh' ? '总报价' : 'Total'} ¥{v.totalQuote}W ·{' '}
                        {v.leadDays}d · {lang === 'zh' ? '质感' : 'Craft'}{' '}
                        {v.scores.craft} / {lang === 'zh' ? '控本' : 'Cost'}{' '}
                        {v.scores.budget}
                      </p>
                      <p className="mt-2 text-xs text-[#7D889B]">{v.note[lang]}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
