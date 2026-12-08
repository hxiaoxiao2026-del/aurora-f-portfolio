import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  JD_ALIGNMENT_ITEMS,
  UI_COPY,
  type Lang,
} from '../data/dossierData';

interface JdAlignmentSectionProps {
  lang: Lang;
  onJumpToCase: (caseId: string) => void;
}

function renderBoldLead(text: string) {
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

export function JdAlignmentSection({
  lang,
  onJumpToCase,
}: JdAlignmentSectionProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {}
  );

  const toggleCard = (index: string) => {
    setExpandedCards((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      id="jd-alignment"
      className="border-b border-[#DFDDD6] bg-[#F9F8F5] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="grid grid-cols-1 gap-5 border-b border-[#DFDDD6] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
              {UI_COPY.sections.alignmentKicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.18] tracking-tight text-[#0C0D10] sm:text-[36px]">
              {UI_COPY.sections.alignmentTitle[lang]}
            </h2>
          </div>
          <p className="text-sm leading-[1.8] text-[#5A5955] lg:col-span-4">
            {UI_COPY.sections.alignmentSubtitle[lang]}
          </p>
        </div>

        {/* Crisp 2x2 Architectural Capability Matrix with Progressive Disclosure */}
        <div className="focus-group mt-10 grid grid-cols-1 gap-px border border-[#DFDDD6] bg-[#DFDDD6] md:grid-cols-2">
          {JD_ALIGNMENT_ITEMS.map((item) => {
            const isOpen = Boolean(expandedCards[item.index]);
            return (
              <article
                key={item.index}
                className="focus-item flex flex-col justify-between bg-[#F9F8F5] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#EAE8E1] pb-3.5">
                    <span className="font-serif text-3xl font-medium leading-none text-[#1D3B66] tabular-nums sm:text-[34px]">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-wide text-[#5A5955]">
                      {item.jdDimension[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#0C0D10] sm:text-[20px]">
                    {item.headline[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.78] text-[#45464A]">
                    {lang === 'zh' ? item.summaryZh : item.summaryEn}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Smooth Expandable Proof Points Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mb-5 space-y-4 border-t border-[#EAE8E1] pt-4">
                          <ul className="space-y-2.5 text-xs leading-[1.75] text-[#35363A] sm:text-[13px]">
                            {item.proofPoints.map((point, idx) => (
                              <li key={idx} className="flex gap-2.5">
                                <span className="pt-0.5 font-mono text-[10.5px] text-[#1D3B66] tabular-nums">
                                  0{idx + 1}
                                </span>
                                <span>{renderBoldLead(point[lang])}</span>
                              </li>
                            ))}
                          </ul>

                          <p className="border-t border-[#EAE8E1] pt-3 text-xs leading-relaxed text-[#5A5955]">
                            <span className="font-semibold text-[#0C0D10]">
                              {lang === 'zh' ? '核心交付物：' : 'Deliverables: '}
                            </span>
                            {item.deliverables[lang]}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
                            {item.evidenceLinks.map((link) => {
                              const isInternal = link.url.startsWith('#');
                              return (
                                <a
                                  key={`${item.index}-${link.url}-${link.label.en}`}
                                  href={link.url}
                                  target={isInternal ? undefined : '_blank'}
                                  rel={
                                    isInternal
                                      ? undefined
                                      : 'noopener noreferrer'
                                  }
                                  className="inline-flex min-h-[34px] items-center gap-1 border-b border-[#1D3B66]/35 pb-0.5 text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:border-[#0C0D10] hover:text-[#0C0D10] whitespace-nowrap shrink-0"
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
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Footer Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE8E1] pt-4">
                    <button
                      type="button"
                      onClick={() => onJumpToCase(item.relatedCaseId)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0C0D10] px-4 py-1.5 text-xs font-medium text-[#F9F8F5] transition-colors duration-150 hover:bg-[#1D3B66] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {lang === 'zh'
                          ? '查看实证战役'
                          : 'View Related Case'}
                      </span>
                      <ArrowDownRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCard(item.index)}
                      aria-expanded={isOpen}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:text-[#0C0D10] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {isOpen
                          ? lang === 'zh'
                            ? '收起要点'
                            : 'Hide Details'
                          : lang === 'zh'
                            ? '展开要点与交付'
                            : 'Expand Proof & Scope'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
