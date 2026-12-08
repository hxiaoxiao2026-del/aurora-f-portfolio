import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Maximize2,
} from 'lucide-react';
import {
  CAMPAIGN_STUDIES,
  EXTENDED_HARDWARE_SKUS,
  UI_COPY,
  type CampaignCategory,
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { CreativeRoiSchematic } from './CreativeRoiSchematic';
import { SafeImage } from './SafeImage';

interface CampaignsSectionProps {
  lang: Lang;
  onOpenLightbox: (asset: LightboxAsset) => void;
  focusedCase?: { id: string; seq: number } | null;
}

const FILTER_OPTIONS: { id: CampaignCategory; label: { zh: string; en: string } }[] = [
  { id: 'all', label: { zh: '全部 4 组战役', en: 'All 4 Campaigns' } },
  { id: 'launch', label: { zh: '重点新品上市', en: 'Flagship Launches' } },
  { id: 'execution', label: { zh: '高压攻坚与供应商', en: 'Crisis & Vendors' } },
  { id: 'brand', label: { zh: '联合宣发与品牌资产', en: 'Co-Branding & Brand' } },
];

function renderHighlightedPoint(text: string) {
  const cnIdx = text.indexOf('：');
  if (cnIdx > 0 && cnIdx < 24) {
    return (
      <>
        <strong className="font-semibold text-[#0C0D10]">
          {text.slice(0, cnIdx + 1)}
        </strong>
        {text.slice(cnIdx + 1)}
      </>
    );
  }
  const enIdx = text.indexOf(': ');
  if (enIdx > 0 && enIdx < 36) {
    return (
      <>
        <strong className="font-semibold text-[#0C0D10]">
          {text.slice(0, enIdx + 1)}
        </strong>
        {text.slice(enIdx + 1)}
      </>
    );
  }
  return text;
}

export function CampaignsSection({
  lang,
  onOpenLightbox,
  focusedCase,
}: CampaignsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CampaignCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const skuTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollSkuTrack = (direction: 'prev' | 'next') => {
    const track = skuTrackRef.current;
    if (!track) return;
    const distance = Math.max(280, Math.floor(track.clientWidth * 0.72));
    track.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!focusedCase) return;
    setActiveFilter('all');
    setExpandedIds((prev) => ({ ...prev, [focusedCase.id]: true }));
    const raf = window.requestAnimationFrame(() => {
      const target = document.getElementById(`case-${focusedCase.id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [focusedCase]);

  const filteredCampaigns =
    activeFilter === 'all'
      ? CAMPAIGN_STUDIES
      : CAMPAIGN_STUDIES.filter((item) => item.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFilteredExpanded =
    filteredCampaigns.length > 0 &&
    filteredCampaigns.every((item) => Boolean(expandedIds[item.id]));

  const toggleAllFiltered = () => {
    const nextState = !allFilteredExpanded;
    setExpandedIds((prev) => {
      const updated = { ...prev };
      for (const item of filteredCampaigns) {
        updated[item.id] = nextState;
      }
      return updated;
    });
  };

  const handleSelectCase = (id: string) => {
    setActiveFilter('all');
    setExpandedIds((prev) => ({ ...prev, [id]: true }));
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`case-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <section
      id="campaigns"
      className="border-b border-[#DFDDD6] bg-[#F1EFEA] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Header + Architectural Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#DFDDD6] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
              {UI_COPY.sections.campaignsKicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.18] tracking-tight text-[#0C0D10] sm:text-[36px]">
              {UI_COPY.sections.campaignsTitle[lang]}
            </h2>
            <p className="mt-3.5 text-sm leading-[1.8] text-[#5A5955]">
              {UI_COPY.sections.campaignsSubtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'zh' ? '按维度筛选代表战役' : 'Filter campaigns'}
            className="flex flex-wrap items-center gap-1 rounded-full border border-[#DFDDD6] bg-[#F9F8F5] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0C0D10] text-[#F9F8F5]'
                      : 'text-[#5A5955] hover:bg-[#F1EFEA] hover:text-[#0C0D10]'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trakyo-Inspired Creative-to-ROI Attribution Blueprint */}
        <CreativeRoiSchematic lang={lang} onSelectCase={handleSelectCase} />

        {/* Index Count Line + One-Click Expand/Collapse All */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#5A5955] tabular-nums">
          <span>
            {lang === 'zh'
              ? `当前呈现 ${filteredCampaigns.length} / ${CAMPAIGN_STUDIES.length} 组代表战役`
              : `Displaying ${filteredCampaigns.length} of ${CAMPAIGN_STUDIES.length} campaign plates`}
          </span>
          <button
            type="button"
            onClick={toggleAllFiltered}
            className="inline-flex min-h-[34px] items-center gap-1.5 font-sans text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:text-[#0C0D10]"
          >
            <span>
              {allFilteredExpanded
                ? lang === 'zh'
                  ? '一键全部收起'
                  : 'Collapse All'
                : lang === 'zh'
                  ? '一键全部展开'
                  : 'Expand All'}
            </span>
            {allFilteredExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Monograph Campaign Plates */}
        <div className="mt-6 space-y-8">
          {filteredCampaigns.map((study) => {
            const isExpanded = Boolean(expandedIds[study.id]);
            return (
              <article
                key={study.id}
                id={`case-${study.id}`}
                className="editorial-card-lift scroll-mt-20 border border-[#DFDDD6] bg-[#F9F8F5]"
              >
                {/* Top Asymmetric Summary Plate */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Visual Plate Column (5 cols) with Pure-White Studio Presentation */}
                  <div className="flex flex-col border-b border-[#DFDDD6] bg-white lg:col-span-5 lg:border-r lg:border-b-0">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          src: study.coverImage,
                          title: study.title[lang],
                          caption: study.brandLine[lang],
                          fallbackTag: study.coverFallbackTag,
                          evidenceUrl: study.evidenceLinks[0]?.url,
                          evidenceLabel: study.evidenceLinks[0]?.label[lang],
                        })
                      }
                      aria-label={
                        lang === 'zh'
                          ? `放大查看 ${study.brandLine.zh} 配图`
                          : `Enlarge visual for ${study.brandLine.en}`
                      }
                      className="group relative flex flex-1 min-h-[230px] w-full items-center justify-center overflow-hidden bg-white text-left sm:min-h-[260px]"
                    >
                      <SafeImage
                        src={study.coverImage}
                        alt={study.brandLine[lang]}
                        fallbackTag={study.coverFallbackTag}
                        tone="light"
                        containerClassName="flex h-[230px] w-full items-center justify-center bg-white sm:h-[260px]"
                        className="h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-[1.04] sm:p-7"
                      />
                      <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#DFDDD6] bg-[#F9F8F5]/95 px-2.5 py-1.5 font-mono text-[11px] text-[#0C0D10] backdrop-blur-xs transition-colors duration-150 group-hover:border-[#0C0D10] group-hover:bg-[#0C0D10] group-hover:text-[#F9F8F5]">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'zh' ? '放大检视' : 'Inspect'}</span>
                      </span>
                    </button>

                    {/* Museum-Style Figure Caption Strip */}
                    <div className="flex items-center justify-between gap-3 border-t border-[#DFDDD6] bg-[#F9F8F5] px-4 py-2.5 text-xs">
                      <span className="truncate font-serif italic text-[#5A5955]">
                        Fig. {study.index} — {study.brandLine[lang]}
                      </span>
                      <span className="font-mono text-[10px] text-[#1D3B66] whitespace-nowrap shrink-0">
                        Plate {study.index}
                      </span>
                    </div>
                  </div>

                  {/* Narrative Briefing Column (7 cols) */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAE8E1] pb-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5A5955]">
                          <span className="font-serif text-lg font-medium text-[#1D3B66] tabular-nums">
                            {study.index}
                          </span>
                          <span aria-hidden="true">/</span>
                          <span className="font-medium text-[#0C0D10]">
                            {study.categoryLabel[lang]}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#5A5955]">
                          {study.brandLine[lang]}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-[#0C0D10] sm:text-[23px]">
                        {study.title[lang]}
                      </h3>

                      {/* Key Outcome Highlight */}
                      <div className="mt-4 border border-[#DFDDD6] bg-[#F1EFEA]/75 px-4 py-3.5 text-sm leading-relaxed text-[#0C0D10]">
                        <span className="font-mono text-[11px] font-medium tracking-wide text-[#1D3B66]">
                          {lang === 'zh' ? '核心战果 · ' : 'OUTCOME · '}
                        </span>
                        <span>{study.oneLineOutcome[lang]}</span>
                      </div>

                      <p className="mt-3.5 line-clamp-1 text-xs text-[#5A5955]">
                        <span className="font-semibold text-[#35363A]">
                          {lang === 'zh' ? '核心交付：' : 'Deliverables: '}
                        </span>
                        {study.deliverables[lang]}
                      </p>
                    </div>

                    {/* Action Bar */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE8E1] pt-5">
                      <button
                        type="button"
                        onClick={() => toggleExpand(study.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#0C0D10] bg-[#F9F8F5] px-5 py-2 text-xs font-semibold tracking-wide text-[#0C0D10] transition-colors duration-150 hover:bg-[#0C0D10] hover:text-[#F9F8F5] whitespace-nowrap shrink-0"
                      >
                        <span>
                          {isExpanded
                            ? lang === 'zh'
                              ? '收起完整复盘'
                              : 'Collapse Dossier'
                            : lang === 'zh'
                              ? '展开完整复盘与图集'
                              : 'Read Full Dossier'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {study.evidenceLinks.slice(0, 2).map((link) => {
                          const isInternal = link.url.startsWith('#');
                          return (
                            <a
                              key={`${study.id}-${link.url}-${link.label.en}`}
                              href={link.url}
                              target={isInternal ? undefined : '_blank'}
                              rel={isInternal ? undefined : 'noopener noreferrer'}
                              className="inline-flex min-h-[38px] items-center gap-1 border-b border-[#1D3B66]/35 pb-0.5 text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:border-[#0C0D10] hover:text-[#0C0D10] whitespace-nowrap shrink-0"
                            >
                              <span>{link.label[lang]}</span>
                              {isInternal ? (
                                <ArrowDownRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Inline Monograph Dossier (Trakyo-Style Smooth Height Accordion) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-[#DFDDD6] bg-[#F9F8F5]"
                    >
                      <div className="px-6 py-7 sm:px-8 sm:py-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                      {/* Left: Challenge Context, Strategy Actions & Verified Outcomes */}
                      <div className="space-y-6 lg:col-span-7">
                        <div className="border border-[#DFDDD6] bg-[#F1EFEA]/50 px-4 py-3.5 text-sm leading-[1.78] text-[#35363A]">
                          <span className="font-semibold text-[#0C0D10]">
                            {lang === 'zh' ? '背景与难点：' : 'Challenge: '}
                          </span>
                          {study.challenge[lang]}
                        </div>

                        <div>
                          <h4 className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
                            {lang === 'zh'
                              ? '策略判断与跨端协同动作'
                              : 'STRATEGY & CROSS-FUNCTIONAL ACTIONS'}
                          </h4>
                          <ul className="mt-3.5 space-y-3 text-sm leading-[1.8] text-[#22242A]">
                            {study.actions.map((action, idx) => (
                              <li key={idx} className="flex gap-3.5">
                                <span className="font-serif text-base font-medium text-[#1D3B66] tabular-nums">
                                  0{idx + 1}.
                                </span>
                                <span>{renderHighlightedPoint(action[lang])}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-[#EAE8E1] pt-5">
                          <h4 className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
                            {lang === 'zh'
                              ? '核心业务成果'
                              : 'KEY BUSINESS OUTCOMES'}
                          </h4>
                          <ul className="mt-3 space-y-2.5 text-sm leading-[1.8] text-[#22242A]">
                            {study.outcomes.map((outcome, idx) => (
                              <li key={idx} className="flex gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#0C0D10]"
                                />
                                <span>{renderHighlightedPoint(outcome[lang])}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {study.frictionFixes && study.frictionFixes.length > 0 && (
                          <div className="border-t border-[#EAE8E1] pt-5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
                                {lang === 'zh'
                                  ? '「能演示 vs 能承诺」转化摩擦修复对照表'
                                  : 'CONVERSION FRICTION AUDIT ("DEMO VS. PROMISE")'}
                              </h4>
                              <span className="font-mono text-[10px] text-[#5A5955]">
                                {lang === 'zh'
                                  ? '反哺 A810 Pro 首月 +269.85%'
                                  : 'Drove +269.85% JD Lift'}
                              </span>
                            </div>

                            <div className="mt-3 divide-y divide-[#DFDDD6] border border-[#DFDDD6] bg-[#F1EFEA]/55">
                              {study.frictionFixes.map((row, idx) => (
                                <div
                                  key={row.issue.en}
                                  className="grid grid-cols-1 gap-2 p-3.5 text-xs leading-relaxed sm:grid-cols-12 sm:gap-4"
                                >
                                  <div className="font-semibold text-[#0C0D10] sm:col-span-3">
                                    <span className="mr-1.5 font-mono text-[11px] text-[#1D3B66] tabular-nums">
                                      0{idx + 1}.
                                    </span>
                                    {row.issue[lang]}
                                  </div>
                                  <div className="text-[#5A5955] sm:col-span-4">
                                    <span className="font-semibold text-[#35363A]">
                                      {lang === 'zh' ? '痛点：' : 'Gap: '}
                                    </span>
                                    {row.gapFound[lang]}
                                  </div>
                                  <div className="text-[#0C0D10] sm:col-span-5">
                                    <span className="font-semibold text-[#1D3B66]">
                                      {lang === 'zh' ? '改版：' : 'Fix: '}
                                    </span>
                                    {row.actionTaken[lang]}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="space-y-1.5 border-t border-[#EAE8E1] pt-4 text-xs leading-relaxed text-[#5A5955]">
                          <p>
                            <span className="font-semibold text-[#0C0D10]">
                              {lang === 'zh' ? '交付清单：' : 'Deliverables: '}
                            </span>
                            {study.deliverables[lang]}
                          </p>
                          {study.attributionNote && (
                            <p className="font-medium text-[#1D3B66]">
                              {study.attributionNote[lang]}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right: Curated Plates & Linked Archive Proof */}
                      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                        <div>
                          <h4 className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
                            {lang === 'zh'
                              ? '真实物料印样（点击放大）'
                              : 'PORTFOLIO PLATES (TAP TO INSPECT)'}
                          </h4>
                          <div className="mt-3.5 grid grid-cols-2 gap-3">
                            {study.gallery.map((media, idx) => (
                              <button
                                key={media.src}
                                type="button"
                                onClick={() =>
                                  onOpenLightbox({
                                    src: media.src,
                                    title: media.label[lang],
                                    caption: study.brandLine[lang],
                                    fallbackTag: media.fallbackTag,
                                    evidenceUrl: study.evidenceLinks[0]?.url,
                                    evidenceLabel:
                                      study.evidenceLinks[0]?.label[lang],
                                  })
                                }
                                className="group overflow-hidden border border-[#DFDDD6] bg-[#0C0D10] text-left transition-colors duration-150 hover:border-[#1D3B66]"
                              >
                                <SafeImage
                                  src={media.src}
                                  alt={media.label[lang]}
                                  fallbackTag={media.fallbackTag}
                                  tone="dark"
                                  containerClassName="aspect-[16/10] w-full"
                                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                    media.src.includes('image_64cb76c8')
                                      ? 'object-top'
                                      : 'object-center'
                                  }`}
                                />
                                <div className="bg-[#F9F8F5] px-2.5 py-2">
                                  <p className="font-mono text-[10px] text-[#1D3B66] tabular-nums">
                                    Fig. {study.index}.{idx + 1}
                                  </p>
                                  <p className="mt-0.5 truncate text-[11px] font-medium text-[#0C0D10]">
                                    {media.label[lang]}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[#EAE8E1] pt-4">
                          <p className="font-mono text-[11px] font-medium tracking-wider text-[#5A5955]">
                            {lang === 'zh'
                              ? '关联完整作品集案例'
                              : 'LINKED PORTFOLIO CASES'}
                          </p>
                          <div className="mt-2.5 divide-y divide-[#EAE8E1] border-y border-[#EAE8E1]">
                            {study.evidenceLinks.map((link) => {
                              const isInternal = link.url.startsWith('#');
                              return (
                                <a
                                  key={`${study.id}-expanded-${link.url}-${link.label.en}`}
                                  href={link.url}
                                  target={isInternal ? undefined : '_blank'}
                                  rel={isInternal ? undefined : 'noopener noreferrer'}
                                  className="flex min-h-[42px] items-center justify-between py-2.5 text-xs transition-colors duration-150 hover:text-[#1D3B66]"
                                >
                                  <span className="font-medium text-[#0C0D10]">
                                    {link.label[lang]}
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#1D3B66] whitespace-nowrap shrink-0">
                                    <span>{link.meta[lang]}</span>
                                    {isInternal ? (
                                      <ArrowDownRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </span>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {/* Extended Verified Hardware SKU Catalog (Cortea-Inspired Horizontal Track + Prev/Next) */}
        <div className="mt-16 border-t border-[#DFDDD6] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#0C0D10]">
                {UI_COPY.sections.extendedSkuHeading[lang]}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#5A5955]">
                {lang === 'zh'
                  ? '智能安防 · 智能养宠 · 车载影像（国内 / 海外）'
                  : 'Smart Security · Pet Tech · Auto Imaging (CN & Global)'}
              </p>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => scrollSkuTrack('prev')}
                aria-label={lang === 'zh' ? '上一组硬件案例' : 'Previous hardware cards'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFDDD6] bg-[#F9F8F5] text-[#0C0D10] transition-colors duration-150 hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-[#F9F8F5]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollSkuTrack('next')}
                aria-label={lang === 'zh' ? '下一组硬件案例' : 'Next hardware cards'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFDDD6] bg-[#F9F8F5] text-[#0C0D10] transition-colors duration-150 hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-[#F9F8F5]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={skuTrackRef}
            className="focus-group no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0"
          >
            {EXTENDED_HARDWARE_SKUS.map((sku, idx) => {
              const isLightSurface = sku.surfaceTone === 'light';
              return (
              <div
                key={sku.name.en}
                className="focus-item flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col justify-between border border-[#DFDDD6] bg-[#F9F8F5] hover:border-[#1D3B66] sm:w-[46vw] lg:w-auto lg:max-w-none"
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: sku.image,
                        title: sku.name[lang],
                        caption: sku.highlight[lang],
                        fallbackTag: sku.name.en,
                        evidenceUrl: sku.evidenceUrl,
                      })
                    }
                    className={`group block w-full overflow-hidden ${
                      isLightSurface
                        ? 'border-b border-[#EAE8E1] bg-white'
                        : 'bg-[#0C0D10]'
                    }`}
                    aria-label={
                      lang === 'zh'
                        ? `放大查看 ${sku.name.zh}`
                        : `Enlarge ${sku.name.en}`
                    }
                  >
                    <SafeImage
                      src={sku.image}
                      alt={sku.name[lang]}
                      fallbackTag={sku.name.en}
                      tone={isLightSurface ? 'light' : 'dark'}
                      containerClassName={`aspect-[16/10] w-full ${
                        isLightSurface ? 'bg-white' : ''
                      }`}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        isLightSurface ? 'object-contain p-3.5' : 'object-cover'
                      }`}
                    />
                  </button>

                  <div className="p-4">
                    <p className="font-mono text-[10px] tracking-wider text-[#1D3B66] tabular-nums">
                      REF. 0{idx + 1} · {sku.line[lang]}
                    </p>
                    <h4 className="mt-1.5 text-sm font-bold text-[#0C0D10]">
                      {sku.name[lang]}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A5955]">
                      {sku.highlight[lang]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EAE8E1] px-4 py-2.5">
                  <a
                    href={sku.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:text-[#0C0D10] hover:underline"
                  >
                    <span>{lang === 'zh' ? '查看案例页' : 'View Case'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
