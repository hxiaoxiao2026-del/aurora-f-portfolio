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
    tabLabel: { zh: '全球上市物料', en: 'Global Launch Kits' },
    tabSub: { zh: '五品类 · 全档位', en: '5 Lines · All Tiers' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '五条产品线全档位覆盖，把硬件卖点做成可全球复用的视觉资产',
      en: 'Full-Tier Launch Visual Systems Across 5 Hardware Lines',
    },
    positioning: {
      zh: '统筹小米 / 米家 / 70mai 三品牌，覆盖车载影像、智能安防、智能养宠、储能、智能穿戴五条线及 A200 到 X800 全档位，11 款 S 级零延误且多款位居品类第一。',
      en: 'Directed launch kits across Xiaomi, Mijia & 70mai spanning 5 categories and A200–X800 tiers—11 zero-slip S-tier launches with multiple #1 bestsellers.',
    },
    keyMetric: { zh: '11 款 S 级 · 1,000+ 物料', en: '11 S-Tier · 1,000+ Assets' },
    keyMetricLabel: { zh: '52 策划案 · 103 主视觉 · 17 成片', en: '52 Decks · 103 KVs · 17 Films' },
    visualSrc: `${PORTFOLIO_BASE}/projects/poster-showcase/22-X800-行车记录仪.webp`,
    visualCaption: {
      zh: '70mai X800 暗调精密工业主视觉 · 适配发布会巨幕与海外 OOH 大牌',
      en: '70mai X800 dark industrial KV built for keynotes & global OOH',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: '全形态上市资产体系化产出', en: 'End-to-End Multi-Format Asset Delivery' },
        evidence: {
          zh: '涵盖 KV、ID 图与 3D 渲染、白底/场景图、TVC、外观与功能视频、产品图赏、预热与详情页；累计沉淀 52 份策划案、1,000+ 物料、103 张主视觉与 17 支成片。',
          en: 'Delivered KVs, 3D ID renders, studio/lifestyle shots, TVCs, design/feature films, teasers & PDPs—totalling 52 decks, 1,000+ visuals, 103 KVs & 17 films.',
        },
      },
      {
        conclusion: { zh: '国内 + Global 双线与区域本地化', en: 'CN + Global Dual-Track Localization' },
        evidence: {
          zh: '全周期统筹 A810 东南亚/欧洲户外大牌与交通媒体、BW500 国内众筹 + 海外 Global 物料包及 M310 区域本地化延展，兼顾小米商城、有品、天猫/京东多平台。',
          en: 'Managed A810 SEA/EU OOH & transit media, BW500 CN crowdfunding + Global kits, and M310 regional localization across Xiaomi Mall, Youpin, Tmall & JD.',
        },
      },
      {
        conclusion: { zh: '系列视觉规范锁死多厂牌一致性', en: 'Series Visual Standards Across Vendors' },
        evidence: {
          zh: '以「品牌十大印记 + CIS 校验 + 统一 Brief」定义色彩、字阶、构图与卖点层级，双品牌五品类在不同供应商手里仍产出同一种视觉语言。',
          en: 'Defined color, type scale, framing & claim hierarchy via Top-10 Brand Signatures + CIS + Unified Brief so external vendors deliver one cohesive language.',
        },
      },
    ],
    deliverables: {
      zh: 'KV（103 张） · ID 图与 3D 渲染 · TVC/外观/功能视频（17 支） · 产品图赏与预热 · 国内/Global 物料包 · 系列 CIS 规范',
      en: 'Hero KVs (103) · 3D ID Renders · TVCs & Feature Films (17) · Galleries & Teasers · CN/Global Packs · Series CIS',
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
    id: 'ecosystem-longtail',
    index: '02',
    tabLabel: { zh: '体系拉通与长尾', en: 'System & Long-Tail' },
    tabSub: { zh: '93.37 评分 · 20+ 常规', en: '93.37 QA · 20+ Core' },
    relatedCaseId: 'xiaomi-doorbell-4',
    headline: {
      zh: '体系内五道审核一次过审（93.37 分），并模块化承接 20+ 长尾新品',
      en: '93.37 First-Pass System QA & Modular Ops for 20+ Long-Tail SKUs',
    },
    positioning: {
      zh: '既能在小米生态链严苛的多方评审体系内跑通 S 级新品闭环，又能用模块化物料包与模板化 Brief 托住日常 20+ 常规款，把高阶创意资源留给旗舰。',
      en: 'Pairs 93.37 first-pass compliance inside Xiaomi’s 5-gate review system with templated modular briefs covering 20+ regular SKUs.',
    },
    keyMetric: { zh: '交付评分 93.37 · 20+ 长尾', en: '93.37 Score · 20+ SKUs' },
    keyMetricLabel: { zh: '拾柴五道审核一次过审', en: 'First-Pass 5-Gate Sign-Off' },
    visualSrc: './assets/aistudio/image_64cb76c8.webp',
    visualCaption: {
      zh: '小米智能门铃 4 Pro · 先定 5 秒记忆卖点，再走通拾柴五道审核一次过审',
      en: 'Xiaomi Doorbell 4 Pro — 5s hook translated through 5-gate first-pass QA',
    },
    visualTone: 'light',
    points: [
      {
        conclusion: { zh: '独立闭环小米「拾柴」五道审核', en: 'Independent 5-Gate Ecosystem Review Loop' },
        evidence: {
          zh: '打通「白皮书 → 文案框架 → 3D/图素 → 精修 → 综管部定版 → 设计/技术/法务/安全/上市五道审核」，按 TTM 上市前 90→30 天倒排，物料一次过审、交付评分达 93.37。',
          en: 'Ran end-to-end Xiaomi Shichai reviews (whitepaper → copy → 3D → retouch → Design/Tech/Legal/Safety/Launch gates) on a T-90→T-30 cadence with 93.37 QA score.',
        },
      },
      {
        conclusion: { zh: '5 秒购买理由驱动 S 级五款爆品', en: 'Single-Line Hooks Across 5 S-Tier Cameras' },
        evidence: {
          zh: '门铃 4/4 Pro 提炼「门前 + 地面快递死角」5 秒阶梯卖点，喂食器锁定「碗上 0 盲区」；覆盖小米摄像头 S 级 5 款（BW300 / BW400 Pro / BW500 / 智能猫眼 2 / 门铃 4·4 Pro）及宠物线。',
          en: 'Distilled doorway+parcel blind-spot hooks for Doorbell 4/4 Pro and zero-blind-spot bowl cam for Pet Feeder across 5 S-tier Xiaomi cameras & pet lines.',
        },
      },
      {
        conclusion: { zh: '非重点与 20+ 长尾新品模板化分流', en: 'Templated Modular Ops for 20+ Core SKUs' },
        evidence: {
          zh: 'S 级之外同步支撑 20+ 款常规与在售新品，建立模块化物料包与模板化 Brief 派单机制，稳住日常上新节奏且不挤占旗舰创意人力与预算。',
          en: 'Supported 20+ regular & sustaining SKUs via modular asset packs and templated briefs—protecting flagship creative bandwidth.',
        },
      },
    ],
    deliverables: {
      zh: '拾柴系统五道审核闭环 · 一张跨部门统一 Brief · 20+ 长尾模块化物料包 · 小米摄像头 S 级 5 款全案',
      en: '5-Gate Audit Loop · Unified Cross-Team Brief · 20+ Long-Tail Modular Packs · 5 S-Tier Camera Kits',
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
    id: 'sop-vendor',
    index: '03',
    tabLabel: { zh: '120天SOP与供商', en: '120d SOP & Vendors' },
    tabSub: { zh: '5分制 · 熔断 · 17.5万', en: '5-Pt Tier · Failover' },
    relatedCaseId: 'xiaomi-bw500',
    headline: {
      zh: '上市前 120 天 SOP × 双轨选商与熔断换商，高压并发稳态交付',
      en: 'T-120 Launch SOP, Dual-Track Vendor Tiering & Failover Governance',
    },
    positioning: {
      zh: '拉通小米综管部 / ID / 研发 / 法务 + 内部三维 + 外部 10+ 供应商；单品最高预算 300 万+，兼具 X800 极简控本与 BW500 压期熔断救场实绩。',
      en: 'Aligned Xiaomi management, ID, R&D, legal, internal 3D & 10+ studios—combining 3M+ RMB scale with 175K lean delivery and crisis failover.',
    },
    keyMetric: { zh: '120天 SOP · 17.5万控本', en: 'T-120 SOP · 175K Lean' },
    keyMetricLabel: { zh: '10+ 供应商 5 分制分档与熔断', en: '10+ Vendors · 5-Pt Tier & Failover' },
    visualSrc: './assets/aistudio/image_5eec116c.webp',
    visualCaption: {
      zh: '小米室外摄像机 BW500 · 3D 红灯果断熔断换商，国内 + Global 一次过审',
      en: 'Xiaomi BW500 — Tier-1 vendor failover achieving first-pass CN & Global sign-off',
    },
    visualTone: 'light',
    points: [
      {
        conclusion: { zh: '上市前 120 天节点 SOP 流程再造', en: 'T-120 Milestone SOP & Unified Intake' },
        evidence: {
          zh: '将「资料对接—卖点梳理—策划案—设计/拍摄/三维—审校—上线」拆成上市前 120 天节点 SOP，输出覆盖内外部设计、电商、采购、法务的统一需求单，把多轮返工压成一次过。',
          en: 'Structured T-120 launch SOP with one unified brief across internal/external design, e-commerce, procurement & legal—cutting multi-round rework.',
        },
      },
      {
        conclusion: { zh: '双轨建库分档与 X800 高性价比标杆', en: '5-Point Vendor Library & X800 175K Proof' },
        evidence: {
          zh: '自建图素/三维/视频/媒介资源库，按专长、价位与 5 分制评分分档，并在小米名录外持续扩充优质新商；X800 仅用 17.5 万完成 18 张图素 + 4 条短片 + 双详情页。',
          en: 'Built a 5-point tiered vendor pool across CGI/film/graphic beyond the default roster; delivered X800 (18 renders + 4 films + 2 PDPs) for 175K RMB.',
        },
      },
      {
        conclusion: { zh: 'BW500 压期熔断换商一次通过双线验收', en: 'BW500 Crunch Failover for CN + Global QA' },
        evidence: {
          zh: '上市倒计时高压下原供应商 3D 渲染未过平台标准，果断直连平台方触发熔断换商并重排节点，最终按期一次通过国内众筹 + 海外 Global 多轮评审。',
          en: 'Triggered Tier-1 vendor failover when legacy 3D failed platform standards under crunch—passing both CN crowdfunding and Global audits on schedule.',
        },
      },
    ],
    deliverables: {
      zh: '上市前 120 天 SOP 节点表 · 跨部门统一需求单 · 供应商 5 分制比价分档库 · 熔断换商风控预案',
      en: 'T-120 Launch SOP · Unified Brief Template · 5-Point Vendor Bid Matrix · Failover Playbook',
    },
    evidenceLinks: [
      {
        label: { zh: '体验下方比价与验收工作台', en: 'Try Bid & QA Workbench Below' },
        url: '#launch-study',
        meta: { zh: '交互模板', en: 'Workbench' },
      },
      {
        label: { zh: '年度策略与风控体系', en: 'Annual Strategy & SOP' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: '流程总纲', en: 'SOP' },
      },
    ],
  },
  {
    id: 'roi-attribution',
    index: '04',
    tabLabel: { zh: '转化 ROI 与声量', en: 'ROI & Brand Health' },
    tabSub: { zh: '+269.85% · 1.44%敏感', en: '+269.85% · 1.44% Neg' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '用六维转化复盘、3D 模块复用与声量监测，让创意直接兑现 ROI',
      en: '6-Dim Friction Audits, 3D Reuse & Meltwater Tracking Driving ROI',
    },
    positioning: {
      zh: '拒绝“上线即结束”：围绕先行/滞后指标拆解用户转化摩擦，同步用模块化复用压低边际预算，并用 Meltwater 追踪品牌声量健康度。',
      en: 'Links creative decisions to audited conversion metrics, 1.3x modular budget reuse, and Meltwater brand-health benchmarks.',
    },
    keyMetric: { zh: '+269.85% · 1.3× 复用', en: '+269.85% · 1.3x Reuse' },
    keyMetricLabel: { zh: '京东转化跃升 · 敏感声量仅 1.44%', en: 'JD Conversion Lift · 1.44% Sentiment' },
    visualSrc: './assets/aistudio/image_2017c109.webp',
    visualCaption: {
      zh: '70mai A810 4K 实拍视觉 · 六维复盘反哺 A810 Pro 京东首月转化 5.03%',
      en: '70mai A810 visual proof — post-mortem drove 5.03% JD conversion on A810 Pro',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: 'A810 Pro 首月转化翻倍跃升', en: 'A810 Pro Audited E-Commerce Lift' },
        evidence: {
          zh: '修复原片外链、双录预期与双口径报价 3 处转化摩擦，首月拉动京东转化达 5.03%（+269.85%）、天猫 2.76%（+115.63%）、跳出率降至 49.16%（-18.20%）。',
          en: 'Fixed 3 PDP friction points, lifting JD conversion to 5.03% (+269.85%), Tmall to 2.76% (+115.63%), and cutting bounce rate -18.20%.',
        },
      },
      {
        conclusion: { zh: '1.3× 预算完成门铃双旗舰齐发', en: '1.3x Budget Twin-Flagship Delivery' },
        evidence: {
          zh: '在智能门铃 4 / 4 Pro 搭建模块化光影与 3D 镜头分层复用规范，仅用单品 1.3× 预算按期交付双机全套 KV、视频、商详与新增高清印刷包材。',
          en: 'Shared lighting rigs and modular 3D scenes across Doorbell 4 / 4 Pro to ship full twin kits plus print packaging on 1.3x single-SKU budget.',
        },
      },
      {
        conclusion: { zh: 'Meltwater 声量监测优于头部竞品', en: 'Meltwater SOV & Sentiment Benchmark' },
        evidence: {
          zh: '落地 Meltwater 舆情监测体系，2022 年品牌声量达 19.6 万条、敏感占比低至 1.44%（显著低于竞品 360 的 3.46%），形成可复盘的品牌健康原档。',
          en: 'Deployed Meltwater monitoring: 196K annual mentions in 2022 with only 1.44% negative sentiment (vs. 3.46% for competitor 360).',
        },
      },
    ],
    deliverables: {
      zh: '六维复盘表 · 先行/滞后指标口径 · 3D 模块化复用规范 · Meltwater 声量监测面板',
      en: '6-Dim Audit Sheet · Leading/Lagging KPIs · Modular 3D SOP · Meltwater SOV Dashboard',
    },
    evidenceLinks: [
      {
        label: { zh: 'A810 完整 GTM 复盘', en: 'A810 GTM Post-Mortem' },
        url: PORTFOLIO_URLS.productPlanning,
        meta: { zh: '策略实证', en: 'GTM Proof' },
      },
      {
        label: { zh: '年度策略与声量复盘', en: 'Strategy & SOV Audits' },
        url: PORTFOLIO_URLS.marketingStrategy,
        meta: { zh: '数据原档', en: 'Metrics' },
      },
    ],
  },
  {
    id: 'crossover-4a',
    index: '05',
    tabLabel: { zh: '跨界事件与4A影视', en: 'Events & 4A Film' },
    tabSub: { zh: '1亿+曝光 · 30+比稿', en: '100M+ · 30+ Pitches' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '全年 1 亿+ 曝光的硬件大事件 × 4A 30+ 场明星与重工影视底盘',
      en: '100M+ Reach Hardware Events × 30+ 4A Celebrity & B2B Films',
    },
    positioning: {
      zh: '既有把 4K 夜视讲成公路美学并做到行业 4K 销量第一的大事件操盘力，也有 4A 时期从现场比稿、脚本分镜到央视投放与片场跟组的完整影视功底。',
      en: 'Combines category-#1 hardware cultural campaigns with agency-honed live pitching, scripting, storyboarding, and TVC set supervision.',
    },
    keyMetric: { zh: '1亿+ 曝光 · 30+ 比稿', en: '100M+ Reach · 30+ Pitches' },
    keyMetricLabel: { zh: '行业 4K 销量第一 · 17 支成片', en: '#1 4K Category Sales · 17 Films' },
    visualSrc: './assets/aistudio/sf-sprint-cover-hd.webp',
    visualCaption: {
      zh: '顺丰同城 × 苏炳添 15s 品牌 TVC · 4A 现场比稿至成片交付代表作',
      en: 'SF Intra-City × Su Bingtian 15s TVC — 4A pitch-to-delivery benchmark',
    },
    visualTone: 'dark',
    points: [
      {
        conclusion: { zh: 'A810 全年曝光 1 亿+ 与 6,000 万+ PV 实测', en: '100M+ Annual Reach & #1 4K Sales' },
        evidence: {
          zh: 'A810 × 陈荣辉《南疆行》6,000km 同场景实测联动国家地理与影像上海艺博会，联合宣发 6,000 万+ PV、上市首期行业 4K 销量第一；M800《云南色彩之旅》400 万+ PV。',
          en: 'A810 × Chen Ronghui 6,000km proof + National Geographic & Photofairs drove 60M+ PV and #1 initial 4K category sales; M800 Yunnan reached 4M+ PV.',
        },
      },
      {
        conclusion: { zh: '2 万置换携程 320 家门店 + MaiX IP 0→1', en: '20K Ctrip 320-Store Barter & MaiX IP' },
        evidence: {
          zh: '携程会员日以 2 万元产品置换「首席合作品牌」，换回 APP 冠名 2 天、双端 banner 与京沪 320 家门店广告机；同步从 0→1 打造 MaiX 角色世界观、2D/3D 规范、动画短片与三阶段快闪。',
          en: 'Traded 20K RMB stock for Ctrip 2-day app naming + 320 Beijing/Shanghai store screens; built MaiX character IP across 2D/3D, film & pop-ups.',
        },
      },
      {
        conclusion: { zh: '4A 30+ 比稿与央视 / 宝马展硬核成片', en: '30+ 4A Pitches, CCTV TVCs & B2B Films' },
        evidence: {
          zh: '完整走通「提案—脚本—分镜—跟组—后期」，交付顺丰 × 苏炳添 15s、德业 × 海清 TVC（央视等平台投放）、联合利华力士/奥妙，及西门子超声、中联重科（上海宝马展首发）、中远海运。',
          en: 'Delivered SF × Su Bingtian 15s, Deye × Hai Qing (CCTV broadcast), Unilever Lux/OMO, Siemens Ultrasound, Zoomlion (bauma China debut) & COSCO.',
        },
      },
    ],
    deliverables: {
      zh: '《南疆行》/《云南》联创专题 · 携程 320 店置换 · MaiX IP 0→1 · 4A 明星/央视 TVC 与 B2B 宣传片',
      en: 'Co-Branded Road Films · Ctrip 320-Store Barter · MaiX IP · Celebrity/CCTV TVCs & B2B Films',
    },
    evidenceLinks: [
      {
        label: { zh: '站内直看 7 支精选影片', en: 'Watch 7 Curated Films Inline' },
        url: '#screening',
        meta: { zh: '站内播放', en: 'Inline' },
      },
      {
        label: { zh: '联合宣发与 MaiX IP 案卷', en: 'Events & MaiX IP Proof' },
        url: PORTFOLIO_URLS.jointPromotion,
        meta: { zh: '跨界实证', en: 'Events' },
      },
    ],
  },
  {
    id: 'pitch-en-ai',
    index: '06',
    tabLabel: { zh: '提案 × 英语 × AI', en: 'Pitch · EN · AI' },
    tabSub: { zh: '立项 · 双语 · AI 演示', en: 'C-Suite · EN · AI' },
    relatedCaseId: '70mai-a810-m800',
    headline: {
      zh: '高层提案立项 × 英语工作语言 × AI 快速产出可演示方案',
      en: 'Executive Pitching × Working English × Rapid AI Pitch Demos',
    },
    positioning: {
      zh: '既能向管理层提报年度策略与创意方向推动立项、用英文 Brief 对接东南亚/欧洲市场，也已将大模型工具链跑通至脚本、AI 搜索与可交互演示页面制作。',
      en: 'Pitches annual creative direction to leadership, writes English briefs/guidelines for SEA & Europe, and applies LLMs to scripts, AI search & clickable web demos.',
    },
    keyMetric: { zh: '双语输出 · 快速出方案', en: 'CN/EN · Rapid AI Demos' },
    keyMetricLabel: { zh: 'Claude / Gemini / Codex / 千问', en: 'Claude · Gemini · Codex · Qwen' },
    visualSrc: `${PORTFOLIO_BASE}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
    visualCaption: {
      zh: '从 4K 品牌官网到下方可操作上市工作台，用直观演示页替代外包首轮漫长沟通',
      en: 'From 4K brand web hub to the interactive launch workbench below — replacing first-round agency loops',
    },
    visualTone: 'light',
    points: [
      {
        conclusion: { zh: '年度策略向上提报与跨团队立项', en: 'Executive Strategy Pitching & Buy-In' },
        evidence: {
          zh: '独立撰写年度品牌与上市创意总纲，面向管理层与大客户高层做现场提案并推动资源立项，贯通 4A 竞标表达力与甲方 ROI 经营视角。',
          en: 'Pitched annual brand strategy and launch directions to executives to secure budget sign-off, pairing 4A storytelling with in-house ROI rigor.',
        },
      },
      {
        conclusion: { zh: '英语工作语言与 SEA / 欧洲规范输出', en: 'Working English for SEA & EU Rollouts' },
        evidence: {
          zh: '中文母语，英语可作为工作语言；直接编写英文 Brief、Global 视觉规范与双语商详框架，顺畅协同东南亚、欧洲区域落地与海外用户实测回改。',
          en: 'Native Chinese & working English; authors English briefs, Global visual guidelines & bilingual PDPs for SEA/EU markets.',
        },
      },
      {
        conclusion: { zh: 'AI 工具链落地脚本、搜索与演示页', en: 'AI Toolchain in Scripts, Search & Demos' },
        evidence: {
          zh: '实战组合 Claude / Gemini / Codex / 千问，1–2 天即可完成物料清单、脚本分镜、可点击提案页与 AI 辅助审校，省去外包首轮等待并沉淀可操作工作台（见第 04 节）。',
          en: 'Combines Claude, Gemini, Codex & Qwen to ship BOMs, storyboards, AI-search copy, QA checks & clickable demos in 1–2 days (see Section 04).',
        },
      },
    ],
    deliverables: {
      zh: '年度高层提案总纲 · 英文 Brief 与海外规范 · AI 脚本/搜索/辅助审校流 · 可交互上市工作台',
      en: 'Executive Strategy Decks · English Briefs & Guides · AI Script/QA Pipeline · Interactive Workbench',
    },
    evidenceLinks: [
      {
        label: { zh: '体验下方上市研究工作台', en: 'Try Launch Workbench Below' },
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
                  全球上市创意物料与
                  <span className="text-[#D4830A]">生产管理六维匹配</span>
                </>
              ) : (
                <>
                  Six-Pillar Fit for{' '}
                  <span className="text-[#D4830A]">Global Launch & Production</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-[1.72] text-[#525D70]">
            {lang === 'zh'
              ? '紧扣「创意经理 · 全球上市创意物料与创意生产管理」核心胜任维度，涵盖 S 级旗舰与 20+ 长尾分工、93.37 体系交付、120 天 SOP 与双语 AI 提效。'
              : 'Aligned to Creative Manager · Global Launch Creatives & Production Management—covering S-tier + 20+ long-tail ops, 93.37 QA, T-120 SOP & bilingual AI workflows.'}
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
