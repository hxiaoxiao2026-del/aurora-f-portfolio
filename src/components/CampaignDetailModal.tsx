import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from 'lucide-react';
import type {
  CampaignStudy,
  Lang,
  LightboxAsset,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface CampaignDetailModalProps {
  study: CampaignStudy | null;
  lang: Lang;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onOpenLightbox: (
    assetOrItems: LightboxAsset | LightboxAsset[],
    startIndex?: number
  ) => void;
}

export function CampaignDetailModal({
  study,
  lang,
  currentIndex,
  totalCount,
  onClose,
  onNavigate,
  onOpenLightbox,
}: CampaignDetailModalProps) {
  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        onNavigate(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, currentIndex, onClose, onNavigate]);

  const galleryLightboxItems = useMemo<LightboxAsset[]>(() => {
    if (!study) return [];
    return study.gallery.map((g) => ({
      src: g.src,
      title: g.label[lang],
      caption: study.brandLine[lang],
      fallbackTag: g.fallbackTag,
      evidenceUrl: study.evidenceLinks[0]?.url,
      evidenceLabel: study.evidenceLinks[0]?.label[lang],
    }));
  }, [study, lang]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="campaign-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={study.title[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/60 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={study.id}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-[#DCE6F5] bg-white shadow-[0_32px_90px_-24px_rgba(18,21,28,0.35)]"
          >
            {/* Sticky Modal Top Navigation Strip */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:px-7">
              <div className="flex min-w-0 items-center gap-2.5 text-xs">
                <span className="font-mono font-semibold text-[#D4830A] tabular-nums">
                  0{currentIndex + 1} / 0{totalCount}
                </span>
                <span aria-hidden="true" className="text-[#C8D8EE]">
                  ·
                </span>
                <span className="truncate font-medium text-[#525D70]">
                  {study.brandLine[lang]}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(currentIndex - 1)}
                  aria-label={lang === 'zh' ? '上一组战役' : 'Previous campaign'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#12151C] transition-colors duration-200 hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(currentIndex + 1)}
                  aria-label={lang === 'zh' ? '下一组战役' : 'Next campaign'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#12151C] transition-colors duration-200 hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === 'zh' ? '关闭弹窗' : 'Close dialog'}
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12151C] text-white transition-colors duration-200 hover:bg-[#1449B8] active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable 4-Part Post-Mortem Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              {/* Top Hero Plate + Title + Outcome Banner */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-white p-5 md:col-span-5">
                  <SafeImage
                    src={study.coverImage}
                    alt={study.title[lang]}
                    fallbackTag={study.coverFallbackTag}
                    tone="light"
                    containerClassName="h-full w-full bg-white"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                    {study.categoryLabel[lang]}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold leading-[1.28] tracking-[-0.025em] text-[#12151C] sm:text-2xl">
                    {study.title[lang]}
                  </h3>
                  <div className="mt-4 rounded-[16px] border border-[#DCE6F5] bg-[#F3F7FD] p-3.5">
                    <p className="font-mono text-[10.5px] font-semibold text-[#1449B8] uppercase">
                      {lang === 'zh' ? '核心核验结果' : 'VERIFIED OUTCOME'}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold leading-[1.68] text-[#12151C]">
                      {study.oneLineOutcome[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Part 01 & 02 */}
              <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#E6EDF6] pt-6 md:grid-cols-12">
                <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 md:col-span-5">
                  <p className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                    {lang === 'zh' ? '01 · 背景与挑战' : '01 · CHALLENGE'}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.76] text-[#4A5568]">
                    {study.challenge[lang]}
                  </p>
                </div>

                <div className="rounded-[20px] border border-[#E6EDF6] bg-white p-5 md:col-span-7">
                  <p className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                    {lang === 'zh' ? '02 · 策略与核心动作' : '02 · STRATEGY & ACTIONS'}
                  </p>
                  <ul className="mt-3 space-y-3 text-[14px] leading-[1.75] text-[#4A5568]">
                    {study.actions.map((act, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="pt-0.5 font-mono text-[11px] font-semibold text-[#1449B8] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{act[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Part 03: Outcomes & Friction Audit */}
              <div className="mt-5 rounded-[20px] border border-[#E6EDF6] bg-white p-5">
                <p className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                  {lang === 'zh'
                    ? '03 · 量化战果与复盘实证'
                    : '03 · AUDITED OUTCOMES & FRICTION AUDIT'}
                </p>
                <ul className="mt-3 space-y-2 text-[14px] font-medium leading-[1.74] text-[#12151C]">
                  {study.outcomes.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1449B8]"
                      />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>

                {study.frictionFixes && study.frictionFixes.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E6EDF6] pt-4 sm:grid-cols-3">
                    {study.frictionFixes.map((fix) => (
                      <div
                        key={fix.issue.en}
                        className="rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] p-3.5 text-xs leading-[1.68]"
                      >
                        <p className="font-semibold text-[#1449B8]">
                          {fix.issue[lang]}
                        </p>
                        <p className="mt-1.5 text-[#525D70]">
                          {fix.gapFound[lang]}
                        </p>
                        <p className="mt-2 border-t border-[#E6EDF6] pt-2 font-medium text-[#12151C]">
                          {fix.actionTaken[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {study.attributionNote && (
                  <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-[#7D889B]">
                    {study.attributionNote[lang]}
                  </p>
                )}
              </div>

              {/* Part 04: Visual Proof Gallery + Deliverables + Links */}
              <div className="mt-5 rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                    {lang === 'zh'
                      ? '04 · 物料印样与原案索引'
                      : '04 · VISUAL PLATES & EVIDENCE'}
                  </p>
                  <span className="font-mono text-[11px] text-[#7D889B]">
                    {lang === 'zh'
                      ? '点击任意缩略图进入连续灯箱'
                      : 'Click any plate for lightbox'}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {study.gallery.map((plate, idx) => (
                    <button
                      key={plate.src}
                      type="button"
                      onClick={() => onOpenLightbox(galleryLightboxItems, idx)}
                      className="group overflow-hidden rounded-[14px] border border-[#DCE6F5] bg-white text-left transition-all duration-200 hover:border-[#1449B8]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F7FD]">
                        <SafeImage
                          src={plate.src}
                          alt={plate.label[lang]}
                          fallbackTag={plate.fallbackTag}
                          tone="light"
                          containerClassName="h-full w-full"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="pointer-events-none absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#12151C]/75 text-white">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="line-clamp-2 px-2.5 py-2 text-[11px] font-medium leading-snug text-[#4A5568]">
                        {plate.label[lang]}
                      </p>
                    </button>
                  ))}
                </div>

                <p className="mt-4 border-t border-[#E6EDF6] pt-3.5 text-xs leading-relaxed text-[#525D70]">
                  <span className="font-semibold text-[#12151C]">
                    {lang === 'zh' ? '交付清单：' : 'Deliverables: '}
                  </span>
                  {study.deliverables[lang]}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {study.evidenceLinks.map((link) => {
                    const isInternal = link.url.startsWith('#');
                    return (
                      <a
                        key={`${study.id}-${link.url}-${link.label.en}`}
                        href={link.url}
                        target={isInternal ? undefined : '_blank'}
                        rel={isInternal ? undefined : 'noopener noreferrer'}
                        onClick={isInternal ? onClose : undefined}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <span>{link.label[lang]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
