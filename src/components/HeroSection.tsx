import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  HERO_METRICS,
  SERVED_BRANDS,
  UI_COPY,
  type Lang,
} from '../data/dossierData';
import { CountUpMetric } from './CountUpMetric';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

const RHYTHM_BEATS = {
  zh: [
    '一张 Brief 对齐五端协同',
    '一套规范管住双品牌五品类',
    '一套验收标准卡住全球交付',
  ],
  en: [
    'One Brief Across 5 Functions',
    'One Standard Across 2 Brands & 5 Lines',
    'One QA Bar for Global Rollouts',
  ],
};

export function HeroSection({ lang, onChangeLang }: HeroSectionProps) {
  return (
    <section id="top" className="gallery-mist-hero relative overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 pt-7 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
        {/* Top Quiet Utility Strip: Target Role Positioning + Clean Language Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE6F5] pb-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-mono font-semibold tracking-wide text-[#1449B8] tabular-nums">
              PORTFOLIO · 2026
            </span>
            <span aria-hidden="true" className="text-[#C8D8EE]">
              ·
            </span>
            <span className="font-medium text-[#525D70]">
              {UI_COPY.hero.targetKicker[lang]}
            </span>
          </div>

          <div
            role="group"
            aria-label={lang === 'zh' ? '切换中英文视图' : 'Switch language'}
            className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-white/85 p-0.5 shadow-[0_6px_18px_-12px_rgba(20,56,128,0.16)]"
          >
            <button
              type="button"
              onClick={() => onChangeLang('zh')}
              className={`min-h-[32px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'zh'
                  ? 'bg-[#12151C] text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[32px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#12151C] text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Asymmetric 12-Column Hero Stage: Left Editorial Thesis + Right 4 Horizontal Metric Strips */}
        <div className="mt-10 grid grid-cols-1 items-center gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1449B8] uppercase">
              {lang === 'zh'
                ? '00 · Aurora 黄友情 · 8 年品牌创意 · 小米生态链 5.5 年 + 4A / 影视 2.5 年'
                : '00 · Aurora Huang · 8 Yrs Brand Creative · 5.5 Yrs Xiaomi Ecosystem + 2.5 Yrs 4A'}
            </p>

            {/* Two-Tone Formula Headline: #12151C + #D4830A, weight 800, tight tracking */}
            <h1 className="mt-4 text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.12] tracking-[-0.034em] text-[#12151C]">
              {lang === 'zh' ? (
                <>
                  把硬核工程语言，
                  <br />
                  转译为
                  <span className="text-[#D4830A]">全球复用的品牌创意资产</span>
                </>
              ) : (
                <>
                  Translating engineering language into{' '}
                  <span className="text-[#D4830A]">
                    globally reusable brand creative assets
                  </span>
                </>
              )}
            </h1>

            {/* 3-Beat Rhythmic Method Statement (Unboxed Zero-Pill Typography) */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] font-semibold text-[#12151C]">
              {RHYTHM_BEATS[lang].map((beat, idx) => (
                <span key={beat} className="inline-flex items-center gap-3">
                  <span>{beat}</span>
                  {idx < RHYTHM_BEATS[lang].length - 1 && (
                    <span
                      aria-hidden="true"
                      className="font-mono text-[#D4830A]"
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.76] text-[#525D70]">
              {UI_COPY.hero.lead[lang]}
            </p>

            {/* Dual Capsule CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#screening"
                className="tactile-capsule inline-flex min-h-[50px] items-center gap-3 rounded-full py-1.5 pr-2 pl-6 text-sm font-semibold text-[#12151C] hover:text-[#1449B8] whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <span className="tactile-orb flex h-9 w-9 items-center justify-center rounded-full text-white">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#campaigns"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-6 text-sm font-semibold text-[#12151C] transition-all duration-200 hover:border-[#C8D8EE] hover:bg-[#F3F7FD] hover:text-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: 4 Restrained, Refined Horizontal Metric Strips */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="flex flex-col gap-2 lg:ml-auto lg:max-w-[456px]">
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label.en}
                  className="gallery-card gallery-card-hover rounded-[16px] bg-white/92 px-4 py-2.5 backdrop-blur-sm"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[10.5px] font-semibold text-[#D4830A] tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="font-mono text-[15.5px] font-bold tracking-tight text-[#1449B8] tabular-nums sm:text-[16px]">
                        <CountUpMetric text={metric.value[lang]} />
                      </p>
                    </div>

                    <p className="text-[12px] font-semibold leading-snug text-[#12151C]">
                      {metric.label[lang]}
                    </p>
                  </div>

                  <p className="mt-1 border-t border-[#E6EDF6]/80 pt-1 pl-[22px] text-[11.5px] leading-[1.55] text-[#647084]">
                    {metric.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pure White Borderless Served Brand Logo Wall (Hover Focus 100%, Siblings Dim to 38%) */}
      <div className="border-y border-[#E6EDF6] bg-white py-9 sm:py-11">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p className="font-mono text-[11.5px] font-medium tracking-wider text-[#7D889B] uppercase">
              {lang === 'zh'
                ? '历年服务与合作代表品牌 · 悬停聚焦单标'
                : 'SELECTED BRANDS SERVED · HOVER TO FOCUS'}
            </p>
            <p className="text-xs text-[#7D889B]">
              {lang === 'zh'
                ? '消费科技 · 智能硬件 · 4A 明星跨界 · 精密 B2B'
                : 'Consumer Tech · Smart Hardware · 4A Celebrity · B2B'}
            </p>
          </div>

          <div className="brand-wall mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-5">
            {SERVED_BRANDS.map((brand) => (
              <div
                key={brand.id}
                title={`${brand.name} — ${brand.roleNote[lang]}`}
                className="brand-wall-item group flex items-center gap-3 rounded-[16px] px-2 py-2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-[#F7FAFF] p-1.5">
                  <SafeImage
                    src={brand.logo}
                    alt={brand.name}
                    fallbackTag={brand.en}
                    tone="light"
                    containerClassName="h-full w-full bg-transparent"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#12151C] group-hover:text-[#1449B8]">
                    {brand.name}
                  </p>
                  <p className="truncate text-[11px] text-[#7D889B]">
                    {brand.roleNote[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
