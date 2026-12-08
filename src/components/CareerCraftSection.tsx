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
  type Lang,
} from '../data/dossierData';

interface CareerCraftSectionProps {
  lang: Lang;
}

export function CareerCraftSection({ lang }: CareerCraftSectionProps) {
  // Default: ONLY core role '02' (70mai 5.5 years) expanded to keep page height crisp
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    '02': true,
  });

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
      className="scroll-mt-[66px] border-t border-[#E6EDF6] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns: Sticky Career Trajectory, Education & Craft Spine */}
          <div className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
                  05 · EXPERIENCE & CRAFT
                </p>
                <h2 className="mt-2.5 text-[clamp(1.7rem,2.8vw,2.35rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#12151C]">
                  {lang === 'zh' ? (
                    <>
                      8 年+ 实战脉络：
                      <span className="text-[#D4830A]">4A 影视 × 硬件 GTM</span>
                    </>
                  ) : (
                    <>
                      8+ Years Track Record:{' '}
                      <span className="text-[#D4830A]">4A Film × Hardware GTM</span>
                    </>
                  )}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.74] text-[#525D70]">
                  {lang === 'zh'
                    ? '默认展开 5.5 年核心智能硬件履历，其余阶段可按需展开或一键总览。'
                    : 'Core 5.5-year smart hardware tenure expanded by default; toggle any phase or expand all.'}
                </p>
              </div>

              {/* Career Growth Spine Card */}
              <div className="rounded-[22px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                  {lang === 'zh' ? '成长演进路径' : 'CAREER TRAJECTORY'}
                </p>
                <ol className="mt-3 space-y-2.5 text-[13px] leading-[1.68] text-[#4A5568]">
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                      18—19
                    </span>
                    <span>
                      {lang === 'zh'
                        ? '凡拓数创 · 三维视效分镜与高层提案基石'
                        : 'Frontop · 3D CGI storyboards & C-suite pitches'}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                      19—20
                    </span>
                    <span>
                      {lang === 'zh'
                        ? '顺动 4A · 30+ 明星与精密 B2B 商业 TVC'
                        : 'Shundong 4A · 30+ celebrity & B2B TVCs'}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                      20—26
                    </span>
                    <span className="font-semibold text-[#12151C]">
                      {lang === 'zh'
                        ? '七十迈 · 11 款 S 级 + 20+ 长尾 · 交付评分 93.37'
                        : '70mai · 11 S-tier + 20+ core · 93.37 QA'}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                      26—今
                    </span>
                    <span>
                      {lang === 'zh'
                        ? '独立顾问 · AI 原生工作流与全球发布体系拆解'
                        : 'Independent · AI workflow & global launch studies'}
                    </span>
                  </li>
                </ol>
              </div>

              {/* Education Background White Card */}
              <div className="gallery-card rounded-[22px] p-5">
                <p className="font-mono text-[11px] font-semibold text-[#1449B8] tabular-nums">
                  {lang === 'zh' ? '教育背景' : 'EDUCATION'} ·{' '}
                  {EDUCATION_INFO.period}
                </p>
                <h3 className="mt-1.5 text-base font-extrabold text-[#12151C]">
                  {EDUCATION_INFO.school[lang]}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#525D70]">
                  {EDUCATION_INFO.degree[lang]}
                </p>
                <p className="mt-3 border-t border-[#E6EDF6] pt-3 text-xs font-semibold text-[#12151C] tabular-nums">
                  {EDUCATION_INFO.gpa[lang]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#525D70]">
                  {EDUCATION_INFO.awards[lang]}
                </p>
              </div>

              {/* Compact 4-Pillar Professional Skills Matrix */}
              <div className="gallery-card rounded-[22px] p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                  {lang === 'zh' ? '专业能力 · 4 大模块' : '4-PILLAR CRAFT STACK'}
                </p>
                <div className="mt-3 space-y-2.5">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.index}
                      className="border-t border-[#E6EDF6] pt-2.5 first:border-t-0 first:pt-0"
                    >
                      <p className="text-xs font-bold text-[#12151C]">
                        <span className="mr-1.5 font-mono text-[11px] text-[#D4830A] tabular-nums">
                          {group.index}
                        </span>
                        {group.title[lang]}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#525D70]">
                        {group.items.map((it) => it[lang]).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Progressive Career Accordion */}
          <div className="lg:col-span-8">
            {/* Utility Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <span className="font-mono text-xs font-semibold text-[#7D889B] tabular-nums">
                {lang === 'zh'
                  ? '2018 — 2026 · 4 段完整履历档案'
                  : '2018 — 2026 · 4 Career Milestones'}
              </span>
              <button
                type="button"
                onClick={toggleAllRoles}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95"
              >
                <span>
                  {allRolesExpanded
                    ? lang === 'zh'
                      ? '收起全部'
                      : 'Collapse All'
                    : lang === 'zh'
                      ? '展开全部'
                      : 'Expand All'}
                </span>
                {allRolesExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Accordion Stack */}
            <div className="space-y-4">
              {CAREER_ROLES.map((item) => {
                const isOpen = Boolean(expandedRoles[item.index]);
                const isCore = item.index === '02';

                return (
                  <article
                    key={item.index}
                    className={`gallery-card overflow-hidden rounded-[24px] transition-all duration-200 ${
                      isOpen ? 'border-[#C8D8EE]' : ''
                    }`}
                  >
                    {/* Clickable Accordion Header */}
                    <button
                      type="button"
                      onClick={() => toggleRole(item.index)}
                      aria-expanded={isOpen}
                      className="flex w-full flex-col gap-3 p-5 text-left transition-colors duration-150 hover:bg-[#F7FAFF]/70 sm:p-6"
                    >
                      <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-sm font-bold text-[#D4830A] tabular-nums">
                            {item.index}
                          </span>
                          <span className="font-mono text-xs font-medium text-[#7D889B] tabular-nums">
                            {item.period}
                          </span>
                          {isCore && (
                            <span className="font-mono text-[11px] font-semibold text-[#1449B8]">
                              · {lang === 'zh' ? '核心 5.5 年' : 'Core 5.5 Yrs'}
                            </span>
                          )}
                        </div>

                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-[#12151C] bg-[#12151C] text-white'
                              : 'border-[#DCE6F5] bg-[#F7FAFF] text-[#12151C]'
                          }`}
                        >
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
                          {item.company[lang]}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#525D70]">
                          {item.role[lang]}
                          <span className="mx-2 text-[#C8D8EE]">·</span>
                          {item.companyNote[lang]}
                        </p>
                      </div>

                      <p className="font-mono text-xs font-semibold text-[#1449B8] tabular-nums">
                        {item.kpiLine[lang]}
                      </p>
                    </button>

                    {/* Progressive Expandable Body */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-5 border-t border-[#E6EDF6] px-5 pt-5 pb-6 sm:px-6">
                            <p className="text-[14.5px] leading-[1.76] text-[#4A5568]">
                              {item.summary[lang]}
                            </p>

                            <div className="space-y-4">
                              {item.responsibilities.map((resp, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-4"
                                >
                                  <h4 className="text-[13.5px] font-bold text-[#12151C]">
                                    <span className="mr-2 font-mono text-[11px] font-semibold text-[#D4830A] tabular-nums">
                                      0{idx + 1}
                                    </span>
                                    {resp.heading[lang]}
                                  </h4>
                                  <p className="mt-1.5 text-[13.5px] leading-[1.76] text-[#525D70]">
                                    {resp.detail[lang]}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {/* Key Outcomes Block */}
                            <div className="rounded-[18px] border border-[#DCE6F5] bg-[#F3F7FD] p-4">
                              <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                                {lang === 'zh' ? '阶段代表成果' : 'KEY OUTCOMES'}
                              </p>
                              <ul className="mt-2 space-y-2 text-[13.5px] font-medium leading-[1.72] text-[#12151C]">
                                {item.outcomes.map((outcome, idx) => (
                                  <li key={idx} className="flex gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1449B8]"
                                    />
                                    <span>{outcome[lang]}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Bottom Keywords & Evidence Links */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] pt-4">
                              <p className="font-mono text-[11px] text-[#7D889B]">
                                {item.keywords[lang]}
                              </p>

                              {item.evidenceLinks && (
                                <div className="flex flex-wrap items-center gap-4">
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
                                        className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:text-[#0E3791] whitespace-nowrap shrink-0"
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
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
