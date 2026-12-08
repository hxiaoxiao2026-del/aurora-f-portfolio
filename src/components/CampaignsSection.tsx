import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  CAMPAIGN_STUDIES,
  EXTENDED_HARDWARE_SKUS,
  type BiText,
  type CampaignCategory,
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface CampaignsSectionProps {
  lang: Lang;
  onOpenCampaign: (id: string) => void;
  onOpenLightbox: (
    assetOrItems: LightboxAsset | LightboxAsset[],
    startIndex?: number
  ) => void;
}

interface ConciseCardMeta {
  metric: BiText;
  shortTitle: BiText;
  shortSubtitle: BiText;
}

const CONCISE_CARD_META: Record<string, ConciseCardMeta> = {
  '70mai-a810-m800': {
    metric: {
      zh: '1 亿+ 曝光 · 京东 +269.85%',
      en: '100M+ Reach · JD +269.85%',
    },
    shortTitle: {
      zh: '70mai A810 / M800 旗舰影像',
      en: '70mai A810 / M800 Flagship',
    },
    shortSubtitle: {
      zh: '全年曝光 1 亿+、首期行业 4K 销量第一；六维复盘驱动京东转化达 5.03%',
      en: '100M+ annual reach & #1 4K launch sales; 6-dim audit lifted JD conversion to 5.03%',
    },
  },
  'xiaomi-doorbell-4': {
    metric: {
      zh: '1.3× 预算 · 交付评分 93.37',
      en: '1.3x Budget · 93.37 QA Score',
    },
    shortTitle: {
      zh: '小米智能门铃 4 / 4 Pro 双发',
      en: 'Xiaomi Doorbell 4 / 4 Pro',
    },
    shortSubtitle: {
      zh: '模块化 3D 复用提前 1 月双发，独立走通小米「拾柴」五道审核一次过审',
      en: 'Modular 3D reuse shipped 1 mo early with first-pass 5-gate Xiaomi Shichai sign-off',
    },
  },
  'xiaomi-bw500': {
    metric: {
      zh: '4 品并发 · 双线一次过审',
      en: '4 Concurrent · 1st-Pass QA',
    },
    shortTitle: {
      zh: '小米室外摄像机 BW500 全球线',
      en: 'Xiaomi BW500 CN & Global',
    },
    shortSubtitle: {
      zh: '5 分制双轨选商与熔断换商，守住国内众筹与海外 Global 同步验收',
      en: '5-point dual-track vendor pool & failover securing CN crowdfunding + Global sign-off',
    },
  },
};

interface AuditRow {
  dimension: BiText;
  painPoint: BiText;
  action: BiText;
  result: BiText;
}

const METHODOLOGY_AUDIT_ROWS: AuditRow[] = [
  {
    dimension: { zh: '01 · 证据验证摩擦', en: '01 · Proof Friction' },
    painPoint: {
      zh: '6,000km 原片藏于网盘外链，高意向用户 5 秒内无法直证夜视画质',
      en: '6,000km raw files hidden in cloud links; buyers could not verify night clarity in 5s',
    },
    action: {
      zh: '卖点旁直接嵌入高能实拍对比短切片，并透明标注测试照度与车速',
      en: 'Embedded short side-by-side night clips directly beside claims with test footnotes',
    },
    result: {
      zh: 'A810 Pro 首月跳出率 -18.20%',
      en: 'Bounce rate -18.20% (49.16%)',
    },
  },
  {
    dimension: { zh: '02 · 双录预期落差', en: '02 · Dual-Cam Clarity' },
    painPoint: {
      zh: '用户评测指出前 4K / 后 1080P 夜间画质存在预期落差',
      en: 'Users flagged expectation gap between 4K front & 1080P rear night clarity',
    },
    action: {
      zh: '商详同屏呈现前后摄同场景实拍对比，严守「能演示 vs 能承诺」边界',
      en: 'Showed simultaneous front/rear test frames with transparent spec boundaries',
    },
    result: {
      zh: '天猫转化 2.76%（+115.63%）',
      en: 'Tmall conversion 2.76% (+115.63%)',
    },
  },
  {
    dimension: { zh: '03 · 报价与 SKU 混杂', en: '03 · SKU Pricing UX' },
    painPoint: {
      zh: '首发与预售双口径报价并存，后摄与降压线配件总价未在一屏说清',
      en: 'Split launch quotes obscured rear-cam & hardwire bundle total cost',
    },
    action: {
      zh: '重构「可实现场景 + 必需配件 + 透明总价」对照卡缩短决策链路',
      en: 'Built unified "scenario + required kit + total price" comparison cards',
    },
    result: {
      zh: '京东转化 5.03%（+269.85%）',
      en: 'JD conversion 5.03% (+269.85%)',
    },
  },
  {
    dimension: { zh: '04 · 双旗舰预算复用', en: '04 · Twin-SKU Reuse' },
    painPoint: {
      zh: '门铃 4 / 4 Pro 双生款预算紧缩，上市窗口提前 1 个月且新增包材任务',
      en: 'Adjacent Doorbell 4 / 4 Pro faced tight budget, 1-month pull-in & print art',
    },
    action: {
      zh: '搭建模块化光影与 3D 镜头分层复用机制，W1–W8 前置锁专色打样',
      en: 'Shared modular lighting rigs & 3D scenes; front-loaded W1–W8 packaging QA',
    },
    result: {
      zh: '1.3× 单品预算提前 1 月双发',
      en: '1.3x budget twin launch, 1 mo early',
    },
  },
  {
    dimension: { zh: '05 · 供应商质量熔断', en: '05 · Vendor Failover' },
    painPoint: {
      zh: 'BW500 4 品并发中途接盘，原制作方材质渲染红灯致小米审核受阻',
      en: 'BW500 inherited mid-cycle; incumbent render defects stalled Xiaomi brand audit',
    },
    action: {
      zh: '直连平台方对齐标准，触发 5 分制资源库一级供应商熔断替换预案',
      en: 'Aligned directly with platform leads and triggered Tier-1 vendor failover',
    },
    result: {
      zh: '国内众筹与 Global 一次过审',
      en: 'First-pass CN & Global sign-off',
    },
  },
  {
    dimension: { zh: '06 · 长尾分流与控本', en: '06 · Long-Tail & Cost' },
    painPoint: {
      zh: '20+ 常规与在售新品易挤占 S 级旗舰创意资源，多方沟通返工耗时',
      en: '20+ regular/sustaining SKUs risked draining flagship creative bandwidth',
    },
    action: {
      zh: '上市前 120 天 SOP + 跨部门统一需求单，长尾走模块化物料包与双轨比价',
      en: 'Built T-120 SOP, unified cross-team brief & templated long-tail modular kits',
    },
    result: {
      zh: '交付评分 93.37 · X800 仅 17.5 万',
      en: '93.37 QA Score · X800 at 175K RMB',
    },
  },
];

export function CampaignsSection({
  lang,
  onOpenCampaign,
  onOpenLightbox,
}: CampaignsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<CampaignCategory>('all');

  const filteredCampaigns =
    activeCategory === 'all'
      ? CAMPAIGN_STUDIES
      : CAMPAIGN_STUDIES.filter((item) => item.category === activeCategory);

  const filters: { id: CampaignCategory; label: string }[] = [
    { id: 'all', label: lang === 'zh' ? '全部 3 组' : 'All (3)' },
    { id: 'launch', label: lang === 'zh' ? '新品上市' : 'Launches' },
    { id: 'execution', label: lang === 'zh' ? '高压风控' : 'Governance' },
    { id: 'brand', label: lang === 'zh' ? '跨界影像' : 'Flagship Imaging' },
  ];

  return (
    <section
      id="campaigns"
      className="scroll-mt-[66px] border-t border-[#E6EDF6] bg-white py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Two-Tone Header + Segmented Category Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
              03 · FLAGSHIP CAMPAIGNS
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#12151C]">
              {lang === 'zh' ? (
                <>
                  3 组代表战役：
                  <span className="text-[#D4830A]">从视觉定调到高 ROI 增长</span>
                </>
              ) : (
                <>
                  Three Flagship Campaigns:{' '}
                  <span className="text-[#D4830A]">Visual Craft to ROI</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[#525D70]">
              {lang === 'zh'
                ? '外层保留白底产品印样、核心数据与一句话副标题；点击任意战役打开完整四段式复盘弹窗与原案图集。'
                : 'Curated white-background hardware plates with audited metrics—open any campaign for the full 4-part post-mortem modal.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'zh' ? '按战役类型筛选' : 'Filter campaigns'}
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1.5"
          >
            {filters.map((f) => {
              const isSelected = activeCategory === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(f.id)}
                  className={`inline-flex min-h-[36px] items-center rounded-full px-4 py-1 text-xs font-semibold transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#12151C] text-white shadow-[0_8px_20px_-10px_rgba(18,21,28,0.4)]'
                      : 'text-[#525D70] hover:bg-white/75 hover:text-[#12151C]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1 Wide + N Two-Column Campaign Exhibition Grid */}
        <div className="mt-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${lang}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {filteredCampaigns.map((study, idx) => {
                const concise = CONCISE_CARD_META[study.id];
                const isLeadBanner =
                  idx === 0 &&
                  (activeCategory === 'all' || filteredCampaigns.length === 1);

                if (isLeadBanner) {
                  return (
                    <article
                      key={study.id}
                      id={`case-${study.id}`}
                      className="gallery-card gallery-card-hover overflow-hidden rounded-[26px] lg:col-span-2"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Left 6 Cols: Pure-White Product Cutout Stage */}
                        <div className="relative border-b border-[#E6EDF6] bg-white p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox(
                                [
                                  {
                                    src: study.coverImage,
                                    title: study.brandLine[lang],
                                    caption: study.oneLineOutcome[lang],
                                    fallbackTag: study.coverFallbackTag,
                                  },
                                  ...study.gallery.map((g) => ({
                                    src: g.src,
                                    title: g.label[lang],
                                    caption: study.brandLine[lang],
                                    fallbackTag: g.fallbackTag,
                                  })),
                                ],
                                0
                              )
                            }
                            className="group relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-white p-6"
                            aria-label={
                              lang === 'zh'
                                ? `大图查看 ${study.brandLine.zh}`
                                : `Inspect ${study.brandLine.en}`
                            }
                          >
                            <SafeImage
                              src={study.coverImage}
                              alt={study.title[lang]}
                              fallbackTag={study.coverFallbackTag}
                              tone="light"
                              containerClassName="h-full w-full bg-white"
                              className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-white/95 px-3 py-1 font-mono text-[10.5px] font-medium text-[#12151C] shadow-xs">
                              <Maximize2 className="h-3 w-3 text-[#1449B8]" aria-hidden="true" />
                              <span>{lang === 'zh' ? '检视原图' : 'Inspect'}</span>
                            </span>
                          </button>
                        </div>

                        {/* Right 6 Cols: Low-Density High-Impact Summary */}
                        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tabular-nums">
                              <span className="font-semibold text-[#D4830A]">
                                {study.index} ·{' '}
                                {lang === 'zh' ? '旗舰头号战役' : 'LEAD FLAGSHIP'}
                              </span>
                              <span className="text-[#7D889B]">
                                {study.categoryLabel[lang]}
                              </span>
                            </div>

                            <p className="mt-5 font-mono text-2xl font-bold tracking-[-0.02em] text-[#1449B8] tabular-nums sm:text-[26px]">
                              {concise?.metric[lang]}
                            </p>

                            <h3 className="mt-2.5 text-2xl font-extrabold leading-[1.24] tracking-[-0.028em] text-[#12151C] sm:text-[28px]">
                              {concise?.shortTitle[lang] ?? study.title[lang]}
                            </h3>

                            <p className="mt-3 text-[15px] leading-[1.72] text-[#525D70]">
                              {concise?.shortSubtitle[lang] ??
                                study.oneLineOutcome[lang]}
                            </p>

                            <p className="mt-5 border-t border-[#E6EDF6] pt-4 text-xs leading-relaxed text-[#7D889B]">
                              {study.enSubtitle}
                            </p>
                          </div>

                          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6EDF6] pt-5">
                            <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                              {lang === 'zh'
                                ? `含 4 段式复盘 · ${study.gallery.length} 张物料印样`
                                : `4-Part Audit · ${study.gallery.length} Plates`}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenCampaign(study.id)}
                              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#12151C] px-5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
                            >
                              <span>
                                {lang === 'zh'
                                  ? '查看完整四段式复盘'
                                  : 'Open 4-Part Post-Mortem'}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={study.id}
                    id={`case-${study.id}`}
                    className="gallery-card gallery-card-hover flex flex-col justify-between overflow-hidden rounded-[24px]"
                  >
                    {/* Pure-White Product Plate Top Stage */}
                    <div className="border-b border-[#E6EDF6] bg-white p-5 sm:p-6">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(
                            [
                              {
                                src: study.coverImage,
                                title: study.brandLine[lang],
                                caption: study.oneLineOutcome[lang],
                                fallbackTag: study.coverFallbackTag,
                              },
                              ...study.gallery.map((g) => ({
                                src: g.src,
                                title: g.label[lang],
                                caption: study.brandLine[lang],
                                fallbackTag: g.fallbackTag,
                              })),
                            ],
                            0
                          )
                        }
                        className="group relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-white p-5"
                        aria-label={
                          lang === 'zh'
                            ? `大图查看 ${study.brandLine.zh}`
                            : `Inspect ${study.brandLine.en}`
                        }
                      >
                        <SafeImage
                          src={study.coverImage}
                          alt={study.title[lang]}
                          fallbackTag={study.coverFallbackTag}
                          tone="light"
                          containerClassName="h-full w-full bg-white"
                          className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[#12151C] shadow-xs">
                          <Maximize2 className="h-3 w-3 text-[#1449B8]" aria-hidden="true" />
                          <span>{lang === 'zh' ? '大图' : 'Zoom'}</span>
                        </span>
                      </button>
                    </div>

                    {/* Crisp Low-Density Meta + Progressive Disclosure Trigger */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                          <span className="font-semibold text-[#D4830A]">
                            {study.index}
                          </span>
                          <span className="truncate text-[#7D889B]">
                            {study.categoryLabel[lang]}
                          </span>
                        </div>

                        <p className="mt-3 font-mono text-lg font-bold tracking-[-0.02em] text-[#1449B8] tabular-nums">
                          {concise?.metric[lang]}
                        </p>

                        <h3 className="mt-1.5 text-lg font-extrabold leading-snug tracking-[-0.022em] text-[#12151C] sm:text-xl">
                          {concise?.shortTitle[lang] ?? study.title[lang]}
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.72] text-[#525D70]">
                          {concise?.shortSubtitle[lang] ??
                            study.oneLineOutcome[lang]}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6EDF6] pt-4">
                        <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                          {lang === 'zh'
                            ? `${study.gallery.length} 张物料印样`
                            : `${study.gallery.length} Plates`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenCampaign(study.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-4 text-xs font-semibold text-[#1449B8] transition-all duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <span>
                            {lang === 'zh' ? '查看四段式复盘' : 'View Audit'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Methodology / Conversion Friction & ROI Comparison Table (Desktop 4-Col Table → Mobile Stacked Cards) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase">
                {lang === 'zh'
                  ? 'METHODOLOGY & ROI AUDIT TABLE'
                  : 'METHODOLOGY & ROI AUDIT TABLE'}
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.025em] text-[#12151C] sm:text-2xl">
                {lang === 'zh' ? (
                  <>
                    转化摩擦诊断与
                    <span className="text-[#D4830A]">制作提效复盘对比表</span>
                  </>
                ) : (
                  <>
                    Conversion Friction &{' '}
                    <span className="text-[#D4830A]">Production ROI Ledger</span>
                  </>
                )}
              </h3>
            </div>
            <p className="font-mono text-xs text-[#7D889B] tabular-nums">
              {lang === 'zh'
                ? '实测对比 · A810 Pro / 门铃 4 Pro / BW500'
                : 'Audited · A810 Pro / Doorbell 4 Pro / BW500'}
            </p>
          </div>

          {/* Desktop 4-Column Hairline Table */}
          <div className="gallery-card mt-5 hidden overflow-hidden rounded-[24px] md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                  <th className="w-[18%] px-6 py-4">
                    {lang === 'zh' ? '复盘维度' : 'Dimension'}
                  </th>
                  <th className="w-[30%] px-5 py-4">
                    {lang === 'zh' ? '发现痛点' : 'Friction Found'}
                  </th>
                  <th className="w-[32%] px-5 py-4">
                    {lang === 'zh' ? '改版 / 风控动作' : 'Action Taken'}
                  </th>
                  <th className="w-[20%] px-6 py-4 text-right">
                    {lang === 'zh' ? '核验结果' : 'Audited Result'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EDF6] text-[13.5px] leading-[1.72]">
                {METHODOLOGY_AUDIT_ROWS.map((row) => (
                  <tr
                    key={row.dimension.en}
                    className="transition-colors duration-150 hover:bg-[#F7FAFF]/70"
                  >
                    <td className="px-6 py-4 align-top font-semibold text-[#12151C] tabular-nums">
                      {row.dimension[lang]}
                    </td>
                    <td className="px-5 py-4 align-top text-[#525D70]">
                      {row.painPoint[lang]}
                    </td>
                    <td className="px-5 py-4 align-top text-[#4A5568]">
                      {row.action[lang]}
                    </td>
                    <td className="px-6 py-4 text-right align-top font-mono text-[13px] font-bold text-[#1449B8] tabular-nums">
                      {row.result[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile (<768px) Stacked Cards Degradation */}
          <div className="mt-5 space-y-3.5 md:hidden">
            {METHODOLOGY_AUDIT_ROWS.map((row) => (
              <div
                key={row.dimension.en}
                className="gallery-card rounded-[20px] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6EDF6] pb-3">
                  <span className="text-sm font-bold text-[#12151C] tabular-nums">
                    {row.dimension[lang]}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1449B8] tabular-nums">
                    {row.result[lang]}
                  </span>
                </div>
                <div className="mt-3 space-y-2.5 text-[13px] leading-[1.7]">
                  <p className="text-[#525D70]">
                    <span className="font-semibold text-[#12151C]">
                      {lang === 'zh' ? '痛点：' : 'Gap: '}
                    </span>
                    {row.painPoint[lang]}
                  </p>
                  <p className="text-[#4A5568]">
                    <span className="font-semibold text-[#12151C]">
                      {lang === 'zh' ? '动作：' : 'Action: '}
                    </span>
                    {row.action[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extended Hardware SKU Footprint */}
        <div className="mt-14 border-t border-[#E6EDF6] pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
              {lang === 'zh'
                ? '更多智能硬件上市版图（国内 / 海外）'
                : 'Extended Hardware Launch Index (CN & Global)'}
            </h3>
            <span className="font-mono text-xs text-[#7D889B] tabular-nums">
              {lang === 'zh'
                ? '11 款 S 级旗舰全覆盖'
                : '11 S-Tier Flagships Covered'}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXTENDED_HARDWARE_SKUS.map((sku) => (
              <a
                key={sku.name.en}
                href={sku.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gallery-card gallery-card-hover group flex flex-col justify-between overflow-hidden rounded-[22px] p-4"
              >
                <div>
                  <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[16px] border border-[#E6EDF6] bg-white p-4">
                    <SafeImage
                      src={sku.image}
                      alt={sku.name[lang]}
                      fallbackTag={sku.name.en}
                      tone="light"
                      containerClassName="h-full w-full bg-white"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3.5 font-mono text-[10.5px] font-semibold text-[#1449B8]">
                    {sku.line[lang]}
                  </p>
                  <h4 className="mt-1 text-sm font-bold leading-snug text-[#12151C]">
                    {sku.name[lang]}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-[1.68] text-[#525D70]">
                    {sku.highlight[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E6EDF6] pt-3 text-xs font-semibold text-[#1449B8]">
                  <span>{lang === 'zh' ? '原案归档' : 'Archive'}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
