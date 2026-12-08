import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_BASE,
  PORTFOLIO_URLS,
  type BiText,
  type EvidenceLink,
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface JdAlignmentSectionProps {
  lang: Lang;
  onJumpToCase: (caseId: string) => void;
  onOpenLightbox: (
    assetOrItems: LightboxAsset | LightboxAsset[],
    startIndex?: number
  ) => void;
}

interface CapabilityTabItem {
  id: string;
  index: string;
  tabLabel: BiText;
  tabSub: BiText;
  relatedCaseId: string;
  headline: BiText;
  positioning: BiText;
  keyMetric: BiText;
  keyMetricLabel: BiText;
  visualSrc: string;
  visualCaption: BiText;
  visualTone?: 'light' | 'dark';
  points: {
    conclusion: BiText;
    evidence: BiText;
  }[];
  deliverables: BiText;
  evidenceLinks: EvidenceLink[];
}

const CAPABILITY_TABS: CapabilityTabItem[] = [
  {
    id: 'global-visual',
    index: '01',
    tabLabel: { zh: '全球上市视觉', en: 'Global Visuals' },
    tabSub: { zh: 'KV · ID · 系列规范', en: 'KV · ID · Standards' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '统一 KV、TVC、ID 图与系列视觉规范的全球标准交付',
      en: 'Unified KV, TVC, ID Render & Series Visual Standards',
    },
    positioning: {
      zh: '在小米 / 米家与 70mai 双体系下主导 11 款 S 级旗舰视觉，兼顾发布会巨幕、海外 OOH 大牌与高低档位差异化表达。',
      en: 'Directed full launch visual kits across 11 S-tier SKUs under Xiaomi, Mijia & 70mai guidelines—from keynotes to SEA/EU OOH.',
    },
    keyMetric: { zh: '11 款 S 级 · 103 张 KV', en: '11 S-Tier · 103 KVs' },
    keyMetricLabel: { zh: '全形态上市资产沉淀', en: 'Launch Asset Volume' },
    visualSrc: `${PORTFOLIO_BASE}/projects/poster-showcase/22-X800-行车记录仪.webp`,
    visualCaption: {
      zh: '70mai X800 暗调精密工业主视觉 · 适配海外大屏与发布会巨幕',
      en: '70mai X800 dark industrial KV built for keynote screens & global OOH',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: '全球大画幅一致验收', en: 'Global OOH & Keynote Consistency' },
        evidence: {
          zh: '主导 A810 巨幕发布会主视觉，并把控东南亚/欧洲干道大牌、公交车身多比例裁切与色准验收。',
          en: 'Directed A810 keynote visual language and multi-ratio OOH / transit adaptations across SEA and Europe.',
        },
      },
      {
        conclusion: { zh: '全形态物料闭环沉淀', en: 'Full-Format Asset Library' },
        evidence: {
          zh: '累计交付 52 份核心策划案、1,000+ 视觉素材（103 张精选海报）、17 支成片、12 套中英商详与 4K 官网。',
          en: 'Delivered 52 launch decks, 1,000+ graphics (103 hero posters), 17 films, 12 CN/EN PDPs & official 4K web hub.',
        },
      },
      {
        conclusion: { zh: '系列视觉与 CIS 规范治理', en: 'CIS & Multi-Line Governance' },
        evidence: {
          zh: '输出 12 章节年度品牌总纲与 CIS 手册，沉淀品牌十大印记与跨部门审校模板，守住多品类长期一致性。',
          en: 'Authored 12-chapter brand CIS and QA templates sustaining identity coherence across security, pet & imaging lines.',
        },
      },
    ],
    deliverables: {
      zh: 'ID 爆炸图/渲染 · 宣发 KV（103 张） · 外观/功能片（17 支） · 东南亚/欧洲 OOH · 系列 CIS 规范',
      en: 'ID Renders · Hero KVs (103) · Feature Films (17) · SEA/EU OOH · Series CIS Guidelines',
    },
    evidenceLinks: [
      {
        label: { zh: '平面海报库（103 张）', en: 'Poster Archive (103)' },
        url: PORTFOLIO_URLS.posterCollection,
        meta: { zh: '视觉档案', en: 'Archive' },
      },
      {
        label: { zh: '70mai 4K 官网', en: '70mai 4K Site' },
        url: PORTFOLIO_URLS.brandWebsite,
        meta: { zh: '官网阵地', en: 'Web Hub' },
      },
    ],
  },
  {
    id: 'strategy-roi',
    index: '02',
    tabLabel: { zh: '策略与转化 ROI', en: 'Strategy & ROI' },
    tabSub: { zh: '六维复盘 · 降本提效', en: 'Audits · Cost Reuse' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '用六维转化复盘与 3D 模块复用，让好创意直接贡献商业转化',
      en: '6-Dim Friction Audits & Modular 3D Reuse Driving Audited ROI',
    },
    positioning: {
      zh: '拒绝“发完即结束”：围绕「能演示 vs 能承诺」拆解详情页摩擦与舆情归因，直接拉升电商转化并压缩重复制作预算。',
      en: 'Closed the creative-to-commerce loop via friction audits, Meltwater tracking, and 3D scene reuse.',
    },
    keyMetric: { zh: '+269.85%', en: '+269.85%' },
    keyMetricLabel: { zh: 'A810 Pro 京东转化率跃升', en: 'A810 Pro JD Conversion Lift' },
    visualSrc: './assets/aistudio/image_2017c109.png',
    visualCaption: {
      zh: '70mai A810 4K 实拍视觉 · 反哺 A810 Pro 首月京东转化达 5.03%',
      en: '70mai A810 visual proof powering A810 Pro 5.03% JD launch conversion',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: 'A810 Pro 转化率翻倍跃升', en: 'Audited E-Commerce Conversion Lift' },
        evidence: {
          zh: '修复原片外链、双录预期与双口径报价 3 处摩擦，首月拉动京东转化 5.03%（+269.85%）、天猫 +115.63%、跳出 -18.20%。',
          en: 'Fixed 3 PDP friction points, lifting JD conversion to 5.03% (+269.85%), Tmall +115.63% & bounce -18.20%.',
        },
      },
      {
        conclusion: { zh: '1.3× 预算完成双旗舰齐发', en: '1.3x Budget Twin-Flagship Delivery' },
        evidence: {
          zh: '在门铃 4 / 4 Pro 建立模块化光影与 3D 镜头分层复用，仅用单品 1.3× 预算交付双机全套视觉、视频与包材。',
          en: 'Shared core lighting and 3D scenes across Doorbell 4 / 4 Pro to ship full twin kits on 1.3x single-SKU spend.',
        },
      },
      {
        conclusion: { zh: 'Meltwater 月度声量归因', en: 'Meltwater SOV Attribution Loop' },
        evidence: {
          zh: '采购并落地 Meltwater 舆情监测与什么值得买复盘（年采 52.2 万），按月追踪声量、情感与媒体层级产出。',
          en: 'Deployed Meltwater monthly SOV/sentiment tracking and SMZDM audits (522K RMB annual buy).',
        },
      },
    ],
    deliverables: {
      zh: 'A810 六维转化复盘 · 3D 模块化复用规范 · Meltwater 声量监测 · BOM 四维定价模型',
      en: 'A810 6-Dim Audit · Modular 3D SOP · Meltwater Attribution · 4-Factor Margin Model',
    },
    evidenceLinks: [
      {
        label: { zh: 'A810 完整 GTM 复盘', en: 'A810 GTM Post-Mortem' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '策略实证', en: 'GTM Proof' },
      },
      {
        label: { zh: '年度策略与风控体系', en: 'Annual Strategy & SOP' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: '策略总纲', en: 'Framework' },
      },
    ],
  },
  {
    id: 'vendor-dri',
    index: '03',
    tabLabel: { zh: '供应商熔断风控', en: 'Vendor & DRI' },
    tabSub: { zh: '300万+ · 10+ 厂牌', en: '3M+ · 10+ Studios' },
    relatedCaseId: 'xiaomi-bw500',
    headline: {
      zh: '单品 300 万+ 预算统筹 10+ 供应商，高压并发下的熔断交付力',
      en: '3M+ RMB Budgets & 10+ Vendors with Circuit-Breaker Governance',
    },
    positioning: {
      zh: '作为单一责任接口（DRI）拉通小米项目组、宣发、产研、BGC 合规与外部厂牌，在压期与质量红灯下稳态止损。',
      en: 'Single-point DRI bridging product, R&D, BGC compliance & 10+ studios across high-pressure concurrent launches.',
    },
    keyMetric: { zh: '300万+ · 4 品并发', en: '3M+ · 4 Concurrent' },
    keyMetricLabel: { zh: '高优先级零延误交付', en: 'Zero-Slip Crunch Delivery' },
    visualSrc: './assets/aistudio/image_5eec116c.png',
    visualCaption: {
      zh: '小米室外摄像机 BW500 · 熔断换商后国内与 Global 一次过审',
      en: 'Xiaomi BW500 — first-pass CN & Global sign-off after Tier-1 vendor failover',
    },
    visualTone: 'light',
    points: [
      {
        conclusion: { zh: 'BW500 全球双线熔断换商', en: 'BW500 Strategic Vendor Failover' },
        evidence: {
          zh: '4 品并发中途接盘且窗口提前 1 个月，识别材质渲染红灯后果断切换一级供应商并直连小米审核端一次过审。',
          en: 'Inherited mid-cycle with 1-month pull-in; triggered Tier-1 failover for first-pass CN & Global Xiaomi audit sign-off.',
        },
      },
      {
        conclusion: { zh: '门铃 W1–W8 压期与包材兜底', en: 'Doorbell W1–W8 Pull-In Defense' },
        evidence: {
          zh: '上市前移 1 个月且新增全套高清印刷包材，前置投入专项视觉人力与周级里程碑卡位，稳守众筹节点。',
          en: 'Absorbed a 1-month launch pull-in plus full print packaging deliverables via front-loaded weekly milestone gates.',
        },
      },
      {
        conclusion: { zh: '米家宠物跨春节 3 个月守线', en: 'Mijia Pet CNY Shutdown Sprint' },
        evidence: {
          zh: '拉通小米云端 PM、初代工厂与客服跨停工期冲刺，锁死“碗上黄金俯拍 0 盲区”差异化主视觉破局白牌竞争。',
          en: 'Aligned Xiaomi PMs, OEM factory & support across CNY shutdowns with differentiated overhead bowl-cam visuals.',
        },
      },
    ],
    deliverables: {
      zh: 'W1–W8 排期甘特 · 供应商熔断替换预案 · 10+ 厂牌验收规范 · 国内 / Global 双线审核清单',
      en: 'W1–W8 Master Gantt · Vendor Failover Playbook · 10+ Studio QA Specs · CN/Global Audit List',
    },
    evidenceLinks: [
      {
        label: { zh: '12 款硬件上市案卷', en: '12 Hardware Launch Cases' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '产品策划', en: 'GTM' },
      },
      {
        label: { zh: '中英 3D 商详佐证', en: 'CN & EN 3D PDPs' },
        url: PORTFOLIO_URLS.productDetails,
        meta: { zh: '商详体系', en: 'PDPs' },
      },
    ],
  },
  {
    id: 'crossover-ip',
    index: '04',
    tabLabel: { zh: '跨界事件与 IP', en: 'Events & IP' },
    tabSub: { zh: '6,000万+ PV · 置换', en: '60M+ PV · Barter' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '用艺术跨界、长途实证与零现金置换，低成本撬动现象级声量',
      en: 'Art Co-Creations, Road Proof & Zero-Cash Barter at Scale',
    },
    positioning: {
      zh: '打破硬件参数自嗨：联动纪实摄影大师、科技大媒、体育赛事与平台级资源置换，把硬核影像做成品牌文化事件。',
      en: 'Paired documentary masters, tech media, marathons & zero-cash retail barter to turn hardware specs into cultural buzz.',
    },
    keyMetric: { zh: '6,000万+ PV', en: '60M+ PV' },
    keyMetricLabel: { zh: 'A810 跨界影像合作声量', en: 'A810 Co-Branded Reach' },
    visualSrc: './assets/aistudio/a810-photography-cropped.webp',
    visualCaption: {
      zh: 'A810 × 中关村在线《南疆行》6,000km 实测 · 6,000 万+ PV',
      en: 'A810 × ZOL 6,000km Southern Xinjiang road proof — 60M+ PV',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: '大师背书与 6,000km 实证破圈', en: 'Artistic Authority & Road Proof' },
        evidence: {
          zh: '联动摄影师陈荣辉、影像上海艺博会、ZOL《南疆行》（6,000 万+ PV）与数字尾巴 M800《云南》（400 万+ PV）。',
          en: 'Partnered with Chen Ronghui, Photofairs Shanghai, ZOL (60M+ PV) & DGtle Yunnan Journey (4M+ PV).',
        },
      },
      {
        conclusion: { zh: '2 万元产品置换 320 家门店', en: '20K-for-320-Store Zero-Cash Barter' },
        evidence: {
          zh: '零媒介现金以 2 万元产品置换携程会员日首席合作、APP 全端曝光及北京 120 家 + 上海 200 家门店广告机。',
          en: 'Traded 20K RMB stock for Ctrip Member Day chief partner app takeovers + 320 Beijing/Shanghai store screens.',
        },
      },
      {
        conclusion: { zh: 'MaiX IP 资产与上海半马植入', en: 'MaiX Brand IP & Marathon Activation' },
        evidence: {
          zh: '0–1 孵化星际小熊 MaiX 3D 规范、定制硬件与动画短片，并落地 70 迈 × 上海半马医疗骑行队官方合作。',
          en: 'Built MaiX character IP across 3D, animated film & custom hardware alongside Shanghai Half Marathon partnership.',
        },
      },
    ],
    deliverables: {
      zh: '《南疆行》/《云南》联创专题 · 影像上海艺博会展陈 · 携程 320 门店置换 · MaiX IP 资产与短片',
      en: 'Co-Branded Road Films · Photofairs Exhibit · Ctrip 320-Store Barter · MaiX IP & Film',
    },
    evidenceLinks: [
      {
        label: { zh: '联合宣发专题案卷', en: 'Co-Branded Campaign Proof' },
        url: PORTFOLIO_URLS.jointPromotion,
        meta: { zh: '跨界破圈', en: 'Events' },
      },
      {
        label: { zh: 'MaiX IP 营销与短片', en: 'MaiX IP Marketing' },
        url: PORTFOLIO_URLS.ipMarketing,
        meta: { zh: '品牌 IP', en: 'Brand IP' },
      },
    ],
  },
  {
    id: '4a-film-pitch',
    index: '05',
    tabLabel: { zh: '4A 影视与提案', en: '4A Film & Pitch' },
    tabSub: { zh: '30+ 竞标 · 明星 TVC', en: '30+ Pitches · TVCs' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '30+ 4A 现场比稿与明星/精密 B2B 影视制片底盘',
      en: '30+ Live 4A Pitch Wins & Celebrity / Precision B2B TVC Craft',
    },
    positioning: {
      zh: '兼具 4A 面向大客户高层的现场竞标说服力，与从 15 秒记忆钩子、三维分镜到导演片场协同的全流程制片功底。',
      en: 'Agency-honed live pitching paired with 15-second commercial hooks, 3D storyboarding, and on-set director supervision.',
    },
    keyMetric: { zh: '30+ 项目 · 17 支精选片', en: '30+ Pitches · 17 Films' },
    keyMetricLabel: { zh: '跨快消/明星/医疗/重工', en: 'FMCG · Celebrity · B2B' },
    visualSrc: `${PORTFOLIO_BASE}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
    visualCaption: {
      zh: '顺丰同城 × 苏炳添 15s 体育跨界 TVC · 15 秒极速心智钩子',
      en: 'SF Intra-City × Su Bingtian 15s commercial — instant speed hook',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: '国民明星 15s 强记忆钩子', en: 'National Celebrity Commercial Hooks' },
        evidence: {
          zh: '服务顺丰同城（苏炳添 15s）与德业家电（海清），完成从现场比稿中标、脚本深化到导演制片片场协同。',
          en: 'Delivered SF Express (Su Bingtian 15s) and Deye (Hai Qing) from live pitch win through set supervision.',
        },
      },
      {
        conclusion: { zh: '精密医疗与大国重工 B2B 转译', en: 'Precision Healthcare & B2B Film Craft' },
        evidence: {
          zh: '操盘西门子超声仪器、中联重科、中远海运、联合利华等头部品牌影片，擅长将晦涩工程原理视觉化转译。',
          en: 'Translated technical authority into compelling film stories for Siemens Ultrasound, Zoomlion, COSCO & Unilever.',
        },
      },
      {
        conclusion: { zh: '三维视效分镜与高层提案', en: '3D CGI Storyboarding & C-Suite Pitches' },
        evidence: {
          zh: '凡拓数创期主导万科、中建、碧桂园等大型数字影片解说词与三维分镜，打牢镜头语言与高管提案底盘。',
          en: 'Authored 3D CGI scripts and C-suite pitch decks for Vanke, CSCEC & OCT during Frontop tenure.',
        },
      },
    ],
    deliverables: {
      zh: '4A 比稿提案脚本 · 15s 明星 TVC · 精密医疗/重工宣传片 · 三维分镜与片场监制',
      en: '4A Pitch Decks · 15s Celebrity TVCs · B2B Precision Films · 3D Storyboards & Shoot QA',
    },
    evidenceLinks: [
      {
        label: { zh: '站内直看顺丰/德业 TVC', en: 'Watch SF & Deye Inline' },
        url: '#screening',
        meta: { zh: '站内播放', en: 'Inline' },
      },
      {
        label: { zh: '浏览 17 支 TVC 成片库', en: 'Open 17-Film Archive' },
        url: PORTFOLIO_URLS.videoTvc,
        meta: { zh: '成片库', en: 'Reel' },
      },
    ],
  },
  {
    id: 'ai-workflow',
    index: '06',
    tabLabel: { zh: 'AI 原生工作流', en: 'AI Workflow' },
    tabSub: { zh: '预演 · Vibe Coding', en: 'Pre-Viz · Prototypes' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '三步 AI 原生工作流：把数周创意沟通压缩为天级可视化原型',
      en: '3-Step AI Workflow Compressing Alignment from Weeks to Days',
    },
    positioning: {
      zh: '将大模型策略压测、AI 图像/视频前置预演与 Codex/Vibe Coding 活原型融入日常上市统筹，显著降低供应商返工。',
      en: 'Integrates LLM messaging tests, AI OOH/TVC pre-viz, and Vibe Coding interactive prototypes into daily launch direction.',
    },
    keyMetric: { zh: '天级活原型 · 3 步闭环', en: 'Same-Day Live Demos' },
    keyMetricLabel: { zh: '策略压测 → 预演 → 交互验证', en: 'Test → Pre-Viz → Prototype' },
    visualSrc: `${PORTFOLIO_BASE}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
    visualCaption: {
      zh: '从官网信息架构到下方交互式上市研究工作台，用活原型拉齐评审共识',
      en: 'From 4K web IA to the interactive launch workbench below — aligning teams with live prototypes',
    },
    visualTone: 'light',
    points: [
      {
        conclusion: { zh: '多模型策略拆解与主张压测', en: 'Multi-LLM Messaging Stress-Tests' },
        evidence: {
          zh: '混用 Claude / ChatGPT / Gemini 加速行业研报速读、电商评价区卡点聚类与多版本核心卖点压力测试。',
          en: 'Uses Claude, ChatGPT & Gemini for research synthesis, review-friction clustering & rapid claim stress-testing.',
        },
      },
      {
        conclusion: { zh: 'AI 大屏与 TVC 分镜前置预演', en: 'AI OOH & TVC Keyframe Pre-Viz' },
        evidence: {
          zh: '在正式棚拍与供应商打样前直出户外大屏氛围图、文创概念图与动态分镜，提前锁死审美方向减少沟通折损。',
          en: 'Produces OOH moodboards and TVC keyframes pre-shoot so studios align visually before production spend.',
        },
      },
      {
        conclusion: { zh: 'Vibe Coding 天级交付可交互工具', en: 'Vibe Coding Interactive Deliverables' },
        evidence: {
          zh: '独立将旗舰发布研究笔记、上市物料清单、视觉验收表与供应商比价模板构建为可操作交互工作台（见下节）。',
          en: 'Built interactive BOM, Visual QA & vendor bid scoring tools (see next section) using Codex/Vibe Coding.',
        },
      },
    ],
    deliverables: {
      zh: 'AI 竞品与差评聚类报告 · AI 预演分镜与氛围图 · Vibe Coding 交互原型与标准化工具台',
      en: 'AI Review Audits · AI Pre-Viz Keyframes · Vibe Coding Live Launch Workbench',
    },
    evidenceLinks: [
      {
        label: { zh: '体验下方上市工作台', en: 'Try Launch Workbench Below' },
        url: '#launch-study',
        meta: { zh: '交互模型', en: 'Interactive' },
      },
      {
        label: { zh: '查看 70mai 4K 官网实录', en: 'Open 70mai 4K Website' },
        url: PORTFOLIO_URLS.brandWebsite,
        meta: { zh: '数字阵地', en: 'Web Hub' },
      },
    ],
  },
];

export function JdAlignmentSection({
  lang,
  onJumpToCase,
  onOpenLightbox,
}: JdAlignmentSectionProps) {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_TABS[0].id);

  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeId) ?? CAPABILITY_TABS[0];

  return (
    <section
      id="jd-alignment"
      className="gallery-mist-band scroll-mt-[66px] border-t border-[#E6EDF6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Two-Tone Editorial Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
              02 · CORE CAPABILITIES
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#12151C]">
              {lang === 'zh' ? (
                <>
                  全球上市创意物料的
                  <span className="text-[#D4830A]">六维交付能力</span>
                </>
              ) : (
                <>
                  Six-Dimension Delivery for{' '}
                  <span className="text-[#D4830A]">Global Launch Creatives</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-[1.72] text-[#525D70]">
            {lang === 'zh'
              ? '紧扣「创意经理 · 全球上市创意物料（KV / TVC / ID 图 / 系列视觉规范）」核心要求，点击切换查看每一维度的可核验实证。'
              : 'Structured around Creative Manager · Global Launch Creatives (KV / TVC / ID / Series Guidelines). Select any pillar for verified proof.'}
          </p>
        </div>

        {/* 6-Tab Horizontal Card-Style Selector Bar */}
        <div
          role="tablist"
          aria-label={
            lang === 'zh' ? '切换六维核心能力面板' : 'Switch six capability tabs'
          }
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CAPABILITY_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`group flex flex-col justify-between rounded-[18px] border px-4 py-3.5 text-left transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'border-[#12151C] bg-[#12151C] text-white shadow-[0_14px_30px_-14px_rgba(18,21,28,0.45)]'
                    : 'border-[#E6EDF6] bg-white text-[#12151C] hover:border-[#C8D8EE] hover:shadow-[0_12px_28px_-18px_rgba(20,56,128,0.18)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive
                        ? 'bg-[#F0A52B]'
                        : 'bg-[#DCE6F5] group-hover:bg-[#1449B8]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2.5 text-[13.5px] font-bold leading-snug tracking-[-0.01em]">
                  {tab.tabLabel[lang]}
                </span>
                <span
                  className={`mt-1 truncate font-mono text-[10.5px] ${
                    isActive ? 'text-white/65' : 'text-[#7D889B]'
                  }`}
                >
                  {tab.tabSub[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* 5:7 Left-Right Split White Card */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab.id}-${lang}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="gallery-card overflow-hidden rounded-[26px] p-6 sm:p-8 lg:p-9"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left 5 Columns: Core Positioning + Proof Plate */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                        CAPABILITY {activeTab.index} / 06
                      </span>
                      <span className="font-mono text-sm font-bold text-[#1449B8] tabular-nums">
                        {activeTab.keyMetric[lang]}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold leading-[1.28] tracking-[-0.025em] text-[#12151C] sm:text-[23px]">
                      {activeTab.headline[lang]}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.76] text-[#525D70]">
                      {activeTab.positioning[lang]}
                    </p>
                  </div>

                  {/* Clickable Visual Evidence Plate */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          src: activeTab.visualSrc,
                          title: activeTab.tabLabel[lang],
                          caption: activeTab.visualCaption[lang],
                          fallbackTag: activeTab.tabLabel.en,
                        })
                      }
                      className="group relative block w-full overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] text-left"
                      aria-label={
                        lang === 'zh'
                          ? `放大查看 ${activeTab.visualCaption.zh}`
                          : `Inspect ${activeTab.visualCaption.en}`
                      }
                    >
                      <SafeImage
                        src={activeTab.visualSrc}
                        alt={activeTab.visualCaption[lang]}
                        fallbackTag={activeTab.tabLabel.en}
                        tone={activeTab.visualTone ?? 'light'}
                        containerClassName="aspect-[16/10] w-full"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#12151C]/75 px-3 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-md">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'zh' ? '大图审视' : 'Inspect'}</span>
                      </span>
                    </button>
                    <p className="mt-2.5 text-[12px] leading-relaxed text-[#7D889B]">
                      {activeTab.visualCaption[lang]}
                    </p>
                  </div>
                </div>

                {/* Right 7 Columns: 「Bold Conclusion — One-Line Proof」 List */}
                <div className="flex flex-col justify-between border-t border-[#E6EDF6] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                      {lang === 'zh'
                        ? '核心结论与可核验实证'
                        : 'VERIFIED PROOF POINTS'}
                    </p>

                    <ul className="mt-4 divide-y divide-[#E6EDF6]">
                      {activeTab.points.map((pt, idx) => (
                        <li
                          key={pt.conclusion.en}
                          className="flex gap-3.5 py-4 first:pt-1 last:pb-1"
                        >
                          <span className="pt-0.5 font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                            0{idx + 1}
                          </span>
                          <p className="text-[14.5px] leading-[1.76] text-[#4A5568]">
                            <strong className="font-bold text-[#12151C]">
                              {pt.conclusion[lang]}
                            </strong>
                            <span
                              aria-hidden="true"
                              className="mx-1.5 text-[#7D889B]"
                            >
                              —
                            </span>
                            <span>{pt.evidence[lang]}</span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean Zero-Pill Deliverables & Actions Footer */}
                  <div className="mt-6 space-y-4 rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-4 sm:p-5">
                    <p className="text-[12.5px] leading-relaxed text-[#525D70]">
                      <span className="font-mono text-[11px] font-semibold text-[#12151C] uppercase">
                        {lang === 'zh' ? '标准交付清单 · ' : 'DELIVERABLES · '}
                      </span>
                      {activeTab.deliverables[lang]}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] pt-3.5">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {activeTab.evidenceLinks.map((link) => {
                          const isInternal = link.url.startsWith('#');
                          return (
                            <a
                              key={`${activeTab.id}-${link.url}-${link.label.en}`}
                              href={link.url}
                              target={isInternal ? undefined : '_blank'}
                              rel={
                                isInternal ? undefined : 'noopener noreferrer'
                              }
                              className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:text-[#0E3791] whitespace-nowrap shrink-0"
                            >
                              <span>{link.label[lang]}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => onJumpToCase(activeTab.relatedCaseId)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#12151C] px-4 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <span>
                          {lang === 'zh'
                            ? '查看对应战役复盘'
                            : 'Open Linked Campaign'}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
