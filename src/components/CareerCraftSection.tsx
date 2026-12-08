import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  CAREER_ROLES,
  EDUCATION_INFO,
  SKILL_GROUPS,
  UI_COPY,
  type Lang,
} from '../data/dossierData';
import { FlagshipLaunchPlaybook } from './FlagshipLaunchPlaybook';

interface CareerCraftSectionProps {
  lang: Lang;
}

export function CareerCraftSection({ lang }: CareerCraftSectionProps) {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>(
    {}
  );

  const toggleRole = (index: string) => {
    setExpandedRoles((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const allRolesExpanded = CAREER_ROLES.every((role) =>
    Boolean(expandedRoles[role.index])
  );

  const toggleAllRoles = () => {
    const next = !allRolesExpanded;
    const updated: Record<string, boolean> = {};
    for (const role of CAREER_ROLES) {
      updated[role.index] = next;
    }
    setExpandedRoles(updated);
  };

  return (
    <section
      id="career"
      className="border-b border-[#DFDDD6] bg-[#F9F8F5] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-wider text-[#1D3B66]">
              {UI_COPY.sections.careerKicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.18] tracking-tight text-[#0C0D10] sm:text-[36px]">
              {UI_COPY.sections.careerTitle[lang]}
            </h2>
          </div>
          <p className="text-sm leading-[1.8] text-[#5A5955] lg:col-span-4">
            {UI_COPY.sections.careerSubtitle[lang]}
          </p>
        </div>

        {/* Chronology Utility Line + One-Click Expand/Collapse All */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 pb-3 font-mono text-xs text-[#5A5955] tabular-nums">
          <span>
            {lang === 'zh'
              ? '2018 — 2026 · 4 段核心职业履历'
              : '2018 — 2026 · 4 Career Milestones'}
          </span>
          <button
            type="button"
            onClick={toggleAllRoles}
            className="inline-flex min-h-[34px] items-center gap-1.5 font-sans text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:text-[#0C0D10]"
          >
            <span>
              {allRolesExpanded
                ? lang === 'zh'
                  ? '一键全部收起'
                  : 'Collapse All'
                : lang === 'zh'
                  ? '一键全部展开'
                  : 'Expand All'}
            </span>
            {allRolesExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Crisp Collapsible Career Chronology Ledger */}
        <div className="divide-y divide-[#DFDDD6] border-y border-[#DFDDD6]">
          {CAREER_ROLES.map((item) => {
            const isOpen = Boolean(expandedRoles[item.index]);
            return (
              <div key={item.index} className="py-5 sm:py-6">
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center lg:gap-6">
                  {/* Index & Period (3 cols) */}
                  <div className="flex items-baseline gap-3 lg:col-span-3">
                    <span className="font-serif text-2xl font-medium text-[#1D3B66] tabular-nums sm:text-[26px]">
                      {item.index}
                    </span>
                    <span className="font-mono text-xs text-[#5A5955] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  {/* Company & Role (4 cols) */}
                  <div className="lg:col-span-4">
                    <h3 className="text-base font-bold text-[#0C0D10] sm:text-[17px]">
                      {item.company[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5A5955]">
                      {item.role[lang]} · {item.companyNote[lang]}
                    </p>
                  </div>

                  {/* KPI Highlight & Expand Toggle (5 cols) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-5">
                    <p className="font-mono text-[11.5px] font-medium leading-relaxed text-[#1D3B66] tabular-nums">
                      {item.kpiLine[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleRole(item.index)}
                      aria-expanded={isOpen}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DFDDD6] bg-white px-4 py-1.5 text-xs font-semibold text-[#0C0D10] transition-colors duration-150 hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-[#F9F8F5] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {isOpen
                          ? lang === 'zh'
                            ? '收起详情'
                            : 'Hide'
                          : lang === 'zh'
                            ? '展开职责'
                            : 'Details'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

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
                      <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#EAE8E1] pt-5 lg:grid-cols-12 lg:gap-8">
                        <div className="space-y-4 lg:col-span-7">
                          <p className="text-sm leading-[1.8] text-[#22242A]">
                            {item.summary[lang]}
                          </p>
                          <p className="font-mono text-[11px] text-[#5A5955]">
                            {item.keywords[lang]}
                          </p>

                          <div className="space-y-3.5 border-t border-[#EAE8E1] pt-4">
                            {item.responsibilities.map((resp, idx) => (
                              <div key={idx}>
                                <h4 className="text-xs font-semibold tracking-wide text-[#0C0D10]">
                                  {resp.heading[lang]}
                                </h4>
                                <p className="mt-1 text-sm leading-[1.78] text-[#35363A]">
                                  {resp.detail[lang]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                          <div className="border border-[#DFDDD6] bg-[#F1EFEA]/70 p-4 sm:p-5">
                            <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#1D3B66]">
                              {lang === 'zh' ? '阶段代表成果' : 'KEY OUTCOMES'}
                            </h4>
                            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#22242A] sm:text-sm">
                              {item.outcomes.map((outcome, idx) => (
                                <li key={idx} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0C0D10]"
                                  />
                                  <span>{outcome[lang]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {item.evidenceLinks && (
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                              {item.evidenceLinks.map((link) => {
                                const isInternal = link.url.startsWith('#');
                                return (
                                  <a
                                    key={`${item.index}-${link.url}`}
                                    href={link.url}
                                    target={isInternal ? undefined : '_blank'}
                                    rel={
                                      isInternal
                                        ? undefined
                                        : 'noopener noreferrer'
                                    }
                                    className="inline-flex min-h-[36px] items-center gap-1 border-b border-[#1D3B66]/35 pb-0.5 text-xs font-semibold text-[#1D3B66] hover:border-[#0C0D10] hover:text-[#0C0D10]"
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
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Editorial Pull-Quote Rest Section */}
        <div className="my-12 border-y border-[#DFDDD6] py-8 text-center sm:py-10">
          <p className="mx-auto max-w-3xl font-serif text-xl font-medium italic leading-relaxed text-[#0C0D10] sm:text-2xl">
            {lang === 'zh'
              ? '「以策略洞察为骨，让品牌声量自有回响。」'
              : '“Strategy as architectural spine; creative resonance that endures.”'}
          </p>
          <p className="mt-2.5 font-mono text-xs tracking-wider text-[#5A5955]">
            {lang === 'zh'
              ? '黄友情 Aurora · 消费科技与品牌创意方法论'
              : 'Aurora Huang · Brand & Hardware GTM Philosophy'}
          </p>
        </div>

        {/* 5-Column Professional Craft & AI Workflow Ledger */}
        <div className="mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#0C0D10]">
              {lang === 'zh'
                ? '全链路专业能力底盘与 AI 创作工作流'
                : 'Full-Stack Creative Craft & Generative AI Workflow'}
            </h3>
            <span className="font-mono text-xs text-[#1D3B66]">
              GTM · Planning · Production · Governance · AI
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-px border border-[#DFDDD6] bg-[#DFDDD6] md:grid-cols-2 lg:grid-cols-5">
            {SKILL_GROUPS.map((group) => {
              const isAi = group.index === '05';
              return (
                <div
                  key={group.index}
                  className={`flex flex-col justify-between p-5 ${
                    isAi
                      ? 'ink-surface'
                      : 'bg-[#F9F8F5] text-[#0C0D10]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-serif text-2xl font-medium tabular-nums ${
                        isAi ? 'text-[#94A3B8]' : 'text-[#1D3B66]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <h4 className="mt-2 text-sm font-bold leading-snug">
                      {group.title[lang]}
                    </h4>
                    <p
                      className={`mt-1 text-[11px] leading-relaxed ${
                        isAi ? 'text-[#A1A1AA]' : 'text-[#5A5955]'
                      }`}
                    >
                      {group.subtitle[lang]}
                    </p>
                  </div>

                  <ul
                    className={`mt-5 space-y-2 border-t pt-4 text-xs leading-relaxed ${
                      isAi
                        ? 'border-[#252830] text-[#E2E8F0]'
                        : 'border-[#EAE8E1] text-[#35363A]'
                    }`}
                  >
                    {group.items.map((skill, idx) => (
                      <li key={idx}>{skill[lang]}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Interactive Vibe-Coding Model: Apple / Samsung / HONOR Launch Playbook */}
          <FlagshipLaunchPlaybook lang={lang} />
        </div>

        {/* Education Institutional Band */}
        <div className="mt-12 border border-[#DFDDD6] bg-[#F1EFEA]/70 p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#1D3B66] tabular-nums">
                {lang === 'zh' ? '教育背景' : 'EDUCATION'} · {EDUCATION_INFO.period}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0C0D10]">
                {EDUCATION_INFO.school[lang]}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#35363A]">
                {EDUCATION_INFO.degree[lang]}
              </p>
            </div>
            <div className="space-y-1.5 text-xs leading-relaxed text-[#35363A] lg:col-span-8">
              <p className="font-semibold text-[#0C0D10] tabular-nums">
                {EDUCATION_INFO.gpa[lang]} · {EDUCATION_INFO.awards[lang]}
              </p>
              <p className="text-[#5A5955]">
                <span className="font-semibold text-[#0C0D10]">
                  {lang === 'zh' ? '主修课程：' : 'Core Courses: '}
                </span>
                {EDUCATION_INFO.courses[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
