import { ArrowDown, ArrowDownRight } from 'lucide-react';
import {
  HERO_METRICS,
  UI_COPY,
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { CountUpMetric } from './CountUpMetric';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onOpenLightbox: (asset: LightboxAsset) => void;
}

const HERO_BRAND_SIGNATURES = [
  '小米 / 米家',
  '70mai',
  '顺丰同城',
  'SIEMENS',
  'Unilever',
  'Deye 德业',
  '中联重科',
  '中远海运',
  'Rinnai 林内',
];

export function HeroSection({ lang, onChangeLang }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="porcelain-light-studio relative overflow-x-clip border-b border-[#DFDDD6] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Ultra-fine architectural drafting grid veil */}
      <div
        aria-hidden="true"
        className="studio-grid-hairlines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_74%_at_52%_38%,black_30%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Folio Utility Line: Role Positioning + Crisp Light-Mode Bilingual Switch */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-3.5 sm:mb-14">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A5955]">
            <span className="font-mono font-medium text-[#1D3B66] tabular-nums">
              Vol. 2026
            </span>
            <span aria-hidden="true" className="text-[#C8C5BC]">
              /
            </span>
            <span className="font-medium text-[#0C0D10]">
              {UI_COPY.hero.targetKicker[lang]}
            </span>
          </div>

          <div
            role="group"
            aria-label={lang === 'zh' ? '切换中英文视图' : 'Switch language'}
            className="inline-flex items-center gap-0.5 rounded-full border border-[#DFDDD6] bg-white/85 p-1 shadow-[0_1px_2px_rgba(12,13,16,0.03)]"
          >
            <button
              type="button"
              onClick={() => onChangeLang('zh')}
              className={`min-h-[32px] rounded-full px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'zh'
                  ? 'bg-[#0C0D10] text-[#F9F8F5]'
                  : 'text-[#5A5955] hover:text-[#0C0D10]'
              }`}
            >
              中文主视图
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[32px] rounded-full px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#0C0D10] text-[#F9F8F5]'
                  : 'text-[#5A5955] hover:text-[#0C0D10]'
              }`}
            >
              English View
            </button>
          </div>
        </div>

        {/* Clean Editorial Broadsheet Hero Opening */}
        <div className="max-w-[920px]">
          <p className="font-serif text-lg italic text-[#1D3B66] sm:text-xl">
            {lang === 'zh'
              ? '黄友情 Aurora · 消费科技 GTM 与全链路品牌创意'
              : 'Aurora Huang · Consumer Tech GTM & Brand Creative Direction'}
          </p>

          <h1 className="mt-4 text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0C0D10]">
            {UI_COPY.hero.headline[lang]}
          </h1>

          <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.8] text-[#45464A] sm:text-base">
            {UI_COPY.hero.lead[lang]}
          </p>

          {/* Sculptural Dual Pill Action Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#screening"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0C0D10] px-6 py-2.5 text-sm font-medium tracking-wide text-[#F9F8F5] shadow-[0_14px_28px_-12px_rgba(12,13,16,0.45)] transition-all duration-150 hover:-translate-y-[1px] hover:bg-[#1D3B66] whitespace-nowrap shrink-0"
            >
              <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#campaigns"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0C0D10]/18 bg-white/80 px-6 py-2.5 text-sm font-medium text-[#0C0D10] backdrop-blur-xs transition-all duration-150 hover:-translate-y-[1px] hover:border-[#1D3B66] hover:bg-white hover:text-[#1D3B66] whitespace-nowrap shrink-0"
            >
              <span>{lang === 'zh' ? '直达 4 组代表战役' : 'Explore 4 Launch Cases'}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural KPI Ledger (Luminous Porcelain Editorial) */}
        <div className="mt-14 border-y border-[#DFDDD6] sm:mt-16">
          <div className="grid grid-cols-2 divide-y divide-[#DFDDD6] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label.en}
                className={`flex flex-col justify-between py-5 sm:py-6 ${
                  idx % 2 === 1 ? 'pl-5 sm:pl-6 lg:px-6' : 'pr-4 sm:pr-6 lg:px-6'
                } ${idx === 0 ? 'lg:pl-0' : ''} ${idx === 3 ? 'lg:pr-0' : ''}`}
              >
                <div>
                  <p className="font-serif text-2xl font-semibold tracking-tight text-[#0C0D10] tabular-nums sm:text-[33px]">
                    <CountUpMetric text={metric.value[lang]} />
                  </p>
                  <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#0C0D10] sm:text-[13px]">
                    {metric.label[lang]}
                  </p>
                </div>
                <div className="mt-2.5">
                  <p className="text-xs leading-relaxed text-[#5A5955]">
                    {metric.detail[lang]}
                  </p>
                  {metric.attribution && (
                    <p className="mt-1.5 font-mono text-[10.5px] font-medium text-[#1D3B66]">
                      {metric.attribution[lang]}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Monochrome Brand Trust Ribbon Anchoring Bottom Edge */}
        <div className="mt-7 flex flex-col items-center gap-3 text-center">
          <p className="font-mono text-[11px] tracking-wider text-[#6B6A64]">
            {lang === 'zh'
              ? '服务与合作过的全球及行业头部品牌'
              : 'SELECTED GLOBAL & CATEGORY-LEADING BRANDS SERVED'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs font-medium tracking-wide text-[#4E4D48] sm:text-[13px]">
            {HERO_BRAND_SIGNATURES.map((brand) => (
              <span
                key={brand}
                className="transition-colors duration-150 hover:text-[#0C0D10] whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
