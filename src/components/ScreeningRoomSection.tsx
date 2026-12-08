import { useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Film,
  Globe,
  Image as ImageIcon,
  Maximize2,
  Play,
} from 'lucide-react';
import {
  PORTFOLIO_URLS,
  SCREENING_POSTERS,
  SCREENING_VIDEOS,
  SCREENING_WEBSITES,
  UI_COPY,
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface ScreeningRoomSectionProps {
  lang: Lang;
  onOpenLightbox: (asset: LightboxAsset) => void;
}

type ScreeningTab = 'video' | 'poster' | 'website';

const REEL_AURA_GRADIENTS = [
  'radial-gradient(circle at 22% 28%, rgba(120, 154, 245, 0.62), transparent 52%), radial-gradient(circle at 78% 72%, rgba(182, 146, 236, 0.48), transparent 54%), radial-gradient(circle at 52% 48%, rgba(116, 198, 224, 0.34), transparent 60%)',
  'radial-gradient(circle at 25% 32%, rgba(224, 168, 120, 0.52), transparent 52%), radial-gradient(circle at 76% 68%, rgba(132, 158, 232, 0.52), transparent 56%), radial-gradient(circle at 50% 50%, rgba(196, 152, 214, 0.34), transparent 58%)',
  'radial-gradient(circle at 28% 25%, rgba(110, 186, 214, 0.58), transparent 54%), radial-gradient(circle at 74% 76%, rgba(126, 142, 238, 0.5), transparent 54%), radial-gradient(circle at 50% 45%, rgba(212, 224, 246, 0.3), transparent 60%)',
  'radial-gradient(circle at 20% 34%, rgba(154, 142, 240, 0.56), transparent 52%), radial-gradient(circle at 80% 66%, rgba(112, 194, 218, 0.48), transparent 54%), radial-gradient(circle at 48% 52%, rgba(226, 176, 206, 0.32), transparent 58%)',
  'radial-gradient(circle at 26% 30%, rgba(232, 186, 134, 0.48), transparent 54%), radial-gradient(circle at 76% 70%, rgba(128, 176, 236, 0.52), transparent 56%), radial-gradient(circle at 52% 46%, rgba(184, 158, 232, 0.34), transparent 58%)',
  'radial-gradient(circle at 24% 28%, rgba(116, 192, 184, 0.52), transparent 54%), radial-gradient(circle at 76% 72%, rgba(130, 156, 242, 0.52), transparent 54%), radial-gradient(circle at 50% 50%, rgba(214, 226, 246, 0.3), transparent 58%)',
  'radial-gradient(circle at 24% 30%, rgba(164, 152, 242, 0.54), transparent 54%), radial-gradient(circle at 78% 68%, rgba(224, 158, 194, 0.46), transparent 54%), radial-gradient(circle at 50% 48%, rgba(120, 184, 232, 0.36), transparent 58%)',
];

const CARD_HOVER_GLOWS = [
  'rgba(104, 128, 224, 0.55)',
  'rgba(154, 110, 218, 0.52)',
  'rgba(96, 182, 206, 0.52)',
  'rgba(208, 154, 104, 0.48)',
  'rgba(204, 108, 158, 0.48)',
  'rgba(112, 194, 148, 0.48)',
];

export function ScreeningRoomSection({
  lang,
  onOpenLightbox,
}: ScreeningRoomSectionProps) {
  const [activeTab, setActiveTab] = useState<ScreeningTab>('video');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    SCREENING_VIDEOS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideoIndex = Math.max(
    0,
    SCREENING_VIDEOS.findIndex((item) => item.id === activeVideoId)
  );
  const activeVideo = SCREENING_VIDEOS[activeVideoIndex] ?? SCREENING_VIDEOS[0];
  const activeAura =
    REEL_AURA_GRADIENTS[activeVideoIndex % REEL_AURA_GRADIENTS.length];

  const handleSelectVideo = (id: string) => {
    setActiveVideoId(id);
    setIsPlaying(false);
  };

  const handlePlayOverlay = () => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(true);
        });
    } else {
      setIsPlaying(true);
    }
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  const tabs: {
    id: ScreeningTab;
    label: string;
    icon: typeof Film;
  }[] = [
    {
      id: 'video',
      label: lang === 'zh' ? '高清影视展映 (7)' : 'HD Films (7)',
      icon: Film,
    },
    {
      id: 'poster',
      label: lang === 'zh' ? '大画幅 KV 图赏 (6)' : 'Hero KVs (6)',
      icon: ImageIcon,
    },
    {
      id: 'website',
      label: lang === 'zh' ? '官网与 4K 阵地 (3)' : '4K Web Hub (3)',
      icon: Globe,
    },
  ];

  return (
    <section
      id="screening"
      className="meltkit-screening-surface relative scroll-mt-16 overflow-hidden border-b border-white/[0.08] py-20 sm:py-26 lg:py-30"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* MeltKit Editorial Header: Tight Tracking, Luminous Pearl-Sapphire Gradient & Floating Pill Dock */}
        <div className="flex flex-col justify-between gap-7 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-white/55">
              {UI_COPY.sections.screeningKicker[lang]}
            </p>
            <h2 className="meltkit-headline-grad mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
              {UI_COPY.sections.screeningTitle[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-white/60">
              {UI_COPY.sections.screeningSubtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={
              lang === 'zh'
                ? '切换展映厅介质类型'
                : 'Switch screening room media'
            }
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-white/[0.09] bg-[#17171B] p-1.5"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#F4F4F4] text-[#0B0B0D] shadow-[0_6px_18px_-6px_rgba(255,255,255,0.45)]'
                      : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels with Silky Studio Cross-Fade */}
        <AnimatePresence mode="wait">
        {/* Tab 1: MeltKit Luminous Aura Cinema Stage + Tactile Rounded Reel Stack */}
        {activeTab === 'video' && (
          <motion.div
            key="tab-video"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-start"
          >
            {/* Left 8 Columns: Floating App Window over Soft Live-Drifting Aura Band */}
            <div className="flex flex-col gap-3 lg:col-span-8">
              <div className="meltkit-aura-band rounded-[28px] border border-white/[0.1] p-3 sm:rounded-[32px] sm:p-4">
                <div
                  aria-hidden="true"
                  className="meltkit-aura-layer transition-all duration-700"
                  style={{ backgroundImage: activeAura }}
                />
                <div aria-hidden="true" className="meltkit-grain" />

                {/* Floating Cinema Window */}
                <div className="relative z-10 overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#09090B] shadow-[0_28px_64px_-22px_rgba(0,0,0,0.85)] sm:rounded-[22px]">
                  {/* Minimal Studio Top Strip */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#101014]/90 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-mono text-[11px] font-medium text-white/90 tabular-nums">
                        0{activeVideoIndex + 1} / 0{SCREENING_VIDEOS.length}
                      </span>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <span className="truncate text-white/70">
                        {activeVideo.category[lang]}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="hidden font-mono text-[11px] text-white/45 sm:inline">
                        {activeVideo.resolutionSpec}
                      </span>
                      <button
                        type="button"
                        onClick={handleFullscreen}
                        aria-label={
                          lang === 'zh' ? '全屏播放影片' : 'Fullscreen video'
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] px-3 text-[11px] font-medium text-white/85 transition-colors duration-150 hover:bg-white/[0.14] hover:text-white"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'zh' ? '全屏' : 'Full'}</span>
                      </button>
                    </div>
                  </div>

                  {/* 16:9 Native Video Stage */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      key={activeVideo.id}
                      src={activeVideo.mp4Url}
                      poster={activeVideo.coverUrl}
                      controls
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                      className="h-full w-full object-contain"
                    />

                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={handlePlayOverlay}
                        aria-label={
                          lang === 'zh'
                            ? `播放 ${activeVideo.title.zh}`
                            : `Play ${activeVideo.title.en}`
                        }
                        className="group absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-[#09090B]"
                      >
                        <SafeImage
                          src={activeVideo.coverUrl}
                          alt={activeVideo.title[lang]}
                          fallbackTag={activeVideo.brand.en}
                          tone="dark"
                          loading="eager"
                          containerClassName="absolute inset-0 h-full w-full"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/15 transition-opacity duration-200 group-hover:opacity-80"
                        />
                        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F4F4] text-[#0B0B0D] shadow-[0_18px_36px_-8px_rgba(0,0,0,0.65)] transition-transform duration-200 group-hover:scale-105">
                          <Play
                            className="ml-0.5 h-6 w-6 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="relative z-10 mt-3.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1 text-xs font-medium text-white/95 backdrop-blur-md">
                          {lang === 'zh'
                            ? '点击播放高清正片'
                            : 'Play HD Film Inline'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Clean Neutral Charcoal Metadata Card (MeltKit .card) */}
              <motion.div
                key={`${activeVideo.id}-${lang}`}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[24px] border border-white/[0.08] bg-[#17171B] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-medium text-white/75">
                    {activeVideo.brand[lang]}
                  </p>
                  <p className="font-mono text-[11px] text-white/45">
                    {activeVideo.role[lang]}
                  </p>
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#F2F2F2] sm:text-xl">
                  {activeVideo.title[lang]}
                </h3>

                <p className="mt-2 text-sm leading-[1.7] text-white/60">
                  {activeVideo.summary[lang]}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs">
                  <div className="flex flex-wrap items-center gap-3">
                    {activeVideo.externalUrl && (
                      <a
                        href={activeVideo.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F4F4F4] px-3.5 font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DFDFDF]"
                      >
                        <span>
                          {activeVideo.externalLabel?.[lang] ??
                            (lang === 'zh' ? '外部原画链接' : 'External Stream')}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={PORTFOLIO_URLS.videoTvc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 font-medium text-white/80 transition-colors duration-150 hover:bg-white/[0.1] hover:text-white"
                    >
                      <span>
                        {lang === 'zh'
                          ? '浏览全部 17 支成片'
                          : 'View All 17 Films'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right 4 Columns: MeltKit Tactile Neutral Reel Stack (8px Gap + Crisp Light Active Card) */}
            <div className="rounded-[28px] border border-white/[0.08] bg-[#141418] p-2.5 lg:col-span-4">
              <div className="flex items-center justify-between px-3 pt-1.5 pb-2.5">
                <span className="text-xs font-medium text-white/75">
                  {lang === 'zh' ? '展映片单' : 'Screening Reels'}
                </span>
                <span className="font-mono text-[11px] text-white/45 tabular-nums">
                  01 — 0{SCREENING_VIDEOS.length}
                </span>
              </div>

              <div className="space-y-1.5">
                {SCREENING_VIDEOS.map((item, idx) => {
                  const isCurrent = item.id === activeVideo.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectVideo(item.id)}
                      className={`group flex min-h-[74px] w-full items-center gap-3 rounded-[18px] p-2 text-left transition-all duration-150 ${
                        isCurrent
                          ? 'bg-[#F4F4F4] text-[#0B0B0D] shadow-[0_10px_24px_-10px_rgba(255,255,255,0.35)]'
                          : 'bg-[#1A1A1F] text-white/85 hover:bg-[#23232A]'
                      }`}
                    >
                      <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-[12px] bg-black">
                        <SafeImage
                          src={item.coverUrl}
                          alt={item.title[lang]}
                          fallbackTag={item.brand.en}
                          tone="dark"
                          containerClassName="h-full w-full"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-1 left-1 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-medium tabular-nums ${
                            isCurrent
                              ? 'bg-[#0B0B0D]/85 text-[#F4F4F4]'
                              : 'bg-black/75 text-white/85'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 pr-1">
                        <p
                          className={`truncate text-[11px] font-medium ${
                            isCurrent ? 'text-[#0B0B0D]/60' : 'text-white/50'
                          }`}
                        >
                          {item.brand[lang]}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug tracking-[-0.01em]">
                          {item.title[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 2: MeltKit Rounded Bento KV Cards with Hover-Only Chromatic Inset Edge Glow */}
        {activeTab === 'poster' && (
          <motion.div
            key="tab-poster"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SCREENING_POSTERS.map((poster, idx) => (
                <article
                  key={poster.id}
                  style={
                    {
                      '--melt-glow':
                        CARD_HOVER_GLOWS[idx % CARD_HOVER_GLOWS.length],
                    } as CSSProperties
                  }
                  className="meltkit-glow-card flex flex-col justify-between rounded-[26px] border border-white/[0.08] p-2.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: poster.imageUrl,
                        title: poster.title[lang],
                        caption: poster.note[lang],
                        fallbackTag: poster.title.en,
                        evidenceUrl: PORTFOLIO_URLS.posterCollection,
                        evidenceLabel:
                          lang === 'zh'
                            ? '查看 103 张完整海报库'
                            : 'Open 103-Poster Archive',
                      })
                    }
                    className="group relative z-10 block w-full overflow-hidden rounded-[18px] bg-black text-left"
                    aria-label={
                      lang === 'zh'
                        ? `放大查看 ${poster.title.zh}`
                        : `Inspect ${poster.title.en}`
                    }
                  >
                    <SafeImage
                      src={poster.imageUrl}
                      alt={poster.title[lang]}
                      fallbackTag={poster.title.en}
                      tone="dark"
                      containerClassName="aspect-[4/3] w-full"
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                        poster.id === 'doorbell-4pro'
                          ? 'object-top'
                          : 'object-center'
                      }`}
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>{lang === 'zh' ? '大图审视' : 'Inspect'}</span>
                    </span>
                  </button>

                  <div className="relative z-10 flex flex-1 flex-col justify-between px-3 pt-4 pb-2.5">
                    <div>
                      <p className="font-mono text-[10.5px] text-white/45 tabular-nums">
                        0{idx + 1} · {poster.series[lang]}
                      </p>
                      <h3 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-[#EAEAEA]">
                        {poster.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/55">
                      {poster.note[lang]}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-white/[0.08] bg-[#17171B] px-5 py-3.5 text-xs text-white/60">
              <span>
                {lang === 'zh'
                  ? '精选 6 张跨品类旗舰主 KV，悬停点亮流光边缘，点击全屏审视。'
                  : 'Curated 6 flagship KVs across categories—hover for soft rim glow, click to inspect full-bleed.'}
              </span>
              <a
                href={PORTFOLIO_URLS.posterCollection}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F4F4F4] px-4 font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DFDFDF] whitespace-nowrap shrink-0"
              >
                <span>
                  {lang === 'zh'
                    ? '浏览全部 103 张精选海报'
                    : 'Browse All 103 Posters'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}

        {/* Tab 3: MeltKit Rounded 4K Web Hub Cards with Hover-Only Chromatic Inset Edge Glow */}
        {activeTab === 'website' && (
          <motion.div
            key="tab-website"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-3 lg:grid-cols-3"
          >
            {SCREENING_WEBSITES.map((site, idx) => (
              <article
                key={site.id}
                style={
                  {
                    '--melt-glow':
                      CARD_HOVER_GLOWS[(idx + 2) % CARD_HOVER_GLOWS.length],
                  } as CSSProperties
                }
                className="meltkit-glow-card flex flex-col justify-between rounded-[26px] border border-white/[0.08] p-2.5"
              >
                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: site.imageUrl,
                        title: site.title[lang],
                        caption: site.description[lang],
                        fallbackTag: site.title.en,
                        evidenceUrl: site.linkUrl,
                        evidenceLabel:
                          lang === 'zh'
                            ? '打开 70mai 官网完整案例'
                            : 'Open 70mai Website Case',
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-[18px] bg-black text-left"
                    aria-label={
                      lang === 'zh'
                        ? `放大查看 ${site.title.zh}`
                        : `Inspect ${site.title.en}`
                    }
                  >
                    <SafeImage
                      src={site.imageUrl}
                      alt={site.title[lang]}
                      fallbackTag={site.title.en}
                      tone="dark"
                      containerClassName="aspect-[16/10] w-full"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>{lang === 'zh' ? '放大预览' : 'Inspect'}</span>
                    </span>
                  </button>

                  <div className="px-3 pt-4 pb-2">
                    <p className="font-mono text-[10.5px] text-white/45 tabular-nums">
                      0{idx + 1} · {site.tag[lang]}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold leading-snug tracking-[-0.015em] text-[#EAEAEA]">
                      {site.title[lang]}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.75] text-white/58">
                      {site.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 px-3 pt-3 pb-2">
                  <a
                    href={site.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors duration-150 hover:bg-[#F4F4F4] hover:text-[#0B0B0D]"
                  >
                    <span>
                      {lang === 'zh'
                        ? '查看官网重构完整案例'
                        : 'View Full Website Case'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
