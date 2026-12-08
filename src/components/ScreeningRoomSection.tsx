import { useMemo, useRef, useState } from 'react';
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
  type Lang,
  type LightboxAsset,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface ScreeningRoomSectionProps {
  lang: Lang;
  onOpenLightbox: (
    assetOrItems: LightboxAsset | LightboxAsset[],
    startIndex?: number
  ) => void;
}

type ScreeningTab = 'video' | 'poster' | 'website';

export function ScreeningRoomSection({
  lang,
  onOpenLightbox,
}: ScreeningRoomSectionProps) {
  const [activeTab, setActiveTab] = useState<ScreeningTab>('video');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    SCREENING_VIDEOS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackMp4, setUseFallbackMp4] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideoIndex = Math.max(
    0,
    SCREENING_VIDEOS.findIndex((item) => item.id === activeVideoId)
  );
  const activeVideo = SCREENING_VIDEOS[activeVideoIndex] ?? SCREENING_VIDEOS[0];
  const isEmbedMode = Boolean(activeVideo.embedUrl && !useFallbackMp4);

  const posterLightboxItems = useMemo<LightboxAsset[]>(
    () =>
      SCREENING_POSTERS.map((poster) => ({
        src: poster.imageUrl,
        title: poster.title[lang],
        caption: poster.note[lang],
        fallbackTag: poster.title.en,
        evidenceUrl: PORTFOLIO_URLS.posterCollection,
        evidenceLabel:
          lang === 'zh'
            ? '浏览 103 张完整海报库'
            : 'Open 103-Poster Archive',
      })),
    [lang]
  );

  const webLightboxItems = useMemo<LightboxAsset[]>(
    () =>
      SCREENING_WEBSITES.map((site) => ({
        src: site.imageUrl,
        title: site.title[lang],
        caption: site.description[lang],
        fallbackTag: site.title.en,
        evidenceUrl: site.linkUrl,
        evidenceLabel:
          lang === 'zh' ? '打开 70mai 官网案例' : 'Open 70mai Website Case',
      })),
    [lang]
  );

  const handleSelectVideo = (id: string) => {
    setActiveVideoId(id);
    setIsPlaying(false);
    setUseFallbackMp4(false);
  };

  const handleToggleStreamSource = () => {
    setUseFallbackMp4((prev) => !prev);
    setIsPlaying(false);
  };

  const handlePlayOverlay = () => {
    if (isEmbedMode) {
      setIsPlaying(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(true));
    } else {
      setIsPlaying(true);
    }
  };

  const handleFullscreen = () => {
    if (isEmbedMode) {
      const stage = stageRef.current;
      if (stage?.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      }
      return;
    }
    const video = videoRef.current;
    if (video?.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
      return;
    }
    const stage = stageRef.current;
    if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch(() => {});
    }
  };

  const tabs: {
    id: ScreeningTab;
    label: string;
    count: number;
    icon: typeof Film;
  }[] = [
    {
      id: 'video',
      label: lang === 'zh' ? '视频放映厅' : 'Film Theater',
      count: SCREENING_VIDEOS.length,
      icon: Film,
    },
    {
      id: 'poster',
      label: lang === 'zh' ? '商业海报网格' : 'Hero KV Grid',
      count: SCREENING_POSTERS.length,
      icon: ImageIcon,
    },
    {
      id: 'website',
      label: lang === 'zh' ? '官网与 4K 展品' : '4K Web Exhibits',
      count: SCREENING_WEBSITES.length,
      icon: Globe,
    },
  ];

  return (
    <section
      id="screening"
      className="scroll-mt-[66px] border-t border-[#E6EDF6] bg-white py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Two-Tone Editorial Header + 3-State Segmented Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
              {lang === 'zh'
                ? '01 · FILM & VISUAL EXHIBITION'
                : '01 · FILM & VISUAL EXHIBITION'}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#12151C]">
              {lang === 'zh' ? (
                <>
                  7 支高清影片与
                  <span className="text-[#D4830A]">大画幅旗舰视觉</span>
                </>
              ) : (
                <>
                  7 HD Launch Films &{' '}
                  <span className="text-[#D4830A]">Flagship Visual Plates</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[#525D70]">
              {lang === 'zh'
                ? '涵盖产品功能片、外观视效片、4A 明星 TVC、跨品类主 KV 与 4K 官网阵地，支持站内直播与连续灯箱审视。'
                : 'Feature films, hardware ID renders, 4A commercial TVCs, hero KVs, and 4K web exhibits—stream or inspect inline.'}
            </p>
          </div>

          {/* 3-State Segmented Control */}
          <div
            role="tablist"
            aria-label={
              lang === 'zh'
                ? '切换展映厅介质类型'
                : 'Switch exhibition media format'
            }
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-[#E6EDF6] bg-[#F3F7FD] p-1.5"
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
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#12151C] text-white shadow-[0_8px_20px_-10px_rgba(18,21,28,0.45)]'
                      : 'text-[#525D70] hover:bg-white/75 hover:text-[#12151C]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#F0A52B]' : 'text-[#7D889B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Format Gallery Body */}
        <div className="mt-9">
          <AnimatePresence mode="wait">
            {/* TAB 1: Cinema Projector (Dark Strictly Confined to Projector Frame) + Light Playlist */}
            {activeTab === 'video' && (
              <motion.div
                key="tab-video"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="gallery-card overflow-hidden rounded-[28px] lg:grid lg:grid-cols-12"
              >
                {/* Left 8 Cols: Dark Cinema Projector Container (Gallery Focus) */}
                <div className="flex flex-col justify-between bg-[#12151C] text-white lg:col-span-8">
                  <div>
                    {/* Projector Top Strip */}
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                      <div className="flex min-w-0 items-center gap-2.5 text-xs">
                        <span className="font-mono text-[11px] font-semibold text-[#F0A52B] tabular-nums">
                          0{activeVideoIndex + 1} / 0{SCREENING_VIDEOS.length}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="truncate text-white/80">
                          {activeVideo.category[lang]}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="hidden font-mono text-[11px] text-white/50 sm:inline">
                          {isEmbedMode
                            ? activeVideo.resolutionSpec
                            : activeVideo.embedUrl
                              ? lang === 'zh'
                                ? '备用直连源'
                                : 'Fallback MP4'
                              : activeVideo.resolutionSpec}
                        </span>
                        {activeVideo.embedUrl && (
                          <button
                            type="button"
                            onClick={handleToggleStreamSource}
                            className="inline-flex h-8 items-center rounded-full border border-white/15 bg-white/5 px-3 text-[11px] font-medium text-white/85 transition-colors duration-200 hover:border-[#F0A52B] hover:text-[#F0A52B] active:scale-95 whitespace-nowrap"
                          >
                            {isEmbedMode
                              ? lang === 'zh'
                                ? '切换备用源'
                                : 'Fallback MP4'
                              : lang === 'zh'
                                ? '切回高清源'
                                : 'HD Stream'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleFullscreen}
                          aria-label={
                            lang === 'zh' ? '全屏播放影片' : 'Fullscreen video'
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[11px] font-medium text-white transition-colors duration-200 hover:border-[#F0A52B] hover:text-[#F0A52B] active:scale-95"
                        >
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>{lang === 'zh' ? '全屏' : 'Full'}</span>
                        </button>
                      </div>
                    </div>

                    {/* 16:9 Cinema Stage (High-Bitrate Embed Stream or Native MP4) */}
                    <div
                      ref={stageRef}
                      className="relative aspect-video w-full overflow-hidden bg-black"
                    >
                      {isEmbedMode ? (
                        isPlaying && (
                          <iframe
                            key={`${activeVideo.id}-embed`}
                            src={activeVideo.embedUrl}
                            title={activeVideo.title[lang]}
                            allow="autoplay; fullscreen; picture-in-picture"
                            allowFullScreen
                            referrerPolicy="no-referrer"
                            className="h-full w-full border-0"
                          />
                        )
                      ) : (
                        <video
                          ref={videoRef}
                          key={`${activeVideo.id}-mp4`}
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
                      )}

                      {!isPlaying && (
                        <button
                          type="button"
                          onClick={handlePlayOverlay}
                          aria-label={
                            lang === 'zh'
                              ? `播放 ${activeVideo.title.zh}`
                              : `Play ${activeVideo.title.en}`
                          }
                          className="group absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-[#0B0E14]"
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
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/50 via-transparent to-transparent"
                          />
                          <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-white/45 bg-[#12151C]/65 text-white shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-[#F0A52B] group-hover:bg-[#1449B8]">
                            <Play
                              className="ml-0.5 h-5 w-5 fill-current"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="relative z-10 mt-3.5 rounded-full border border-white/20 bg-[#12151C]/70 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wider text-white/95 backdrop-blur-md">
                            {lang === 'zh'
                              ? '点击播放高清正片'
                              : 'PLAY HD FILM INLINE'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Projector Credits Bar */}
                  <motion.div
                    key={`${activeVideo.id}-${lang}`}
                    initial={{ opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-white/10 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[11.5px] font-semibold text-[#F0A52B]">
                        {activeVideo.brand[lang]}
                      </span>
                      <span className="text-white/55">
                        {activeVideo.role[lang]}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                      {activeVideo.title[lang]}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.72] text-white/70">
                      {activeVideo.summary[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs">
                      {activeVideo.externalUrl && (
                        <a
                          href={activeVideo.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-white px-4 font-semibold text-[#12151C] transition-colors duration-200 hover:bg-[#F0A52B] active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <span>
                            {activeVideo.externalLabel?.[lang] ??
                              (lang === 'zh'
                                ? '外部原画链接'
                                : 'External Stream')}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={PORTFOLIO_URLS.videoTvc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-4 font-medium text-white/90 transition-colors duration-200 hover:border-[#F0A52B] hover:text-[#F0A52B] active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <span>
                          {lang === 'zh'
                            ? '浏览全部 17 支成片'
                            : 'View All 17 Films'}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                </div>

                {/* Right 4 Cols: Light Editorial Screening Queue */}
                <div className="flex flex-col border-t border-[#E6EDF6] bg-[#F7FAFF] lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div className="flex items-center justify-between border-b border-[#E6EDF6] bg-white px-5 py-3.5">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#1449B8] uppercase">
                      {lang === 'zh' ? '放映片单 · REEL INDEX' : 'REEL INDEX'}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#D4830A] tabular-nums">
                      01 — 0{SCREENING_VIDEOS.length}
                    </span>
                  </div>

                  <div className="divide-y divide-[#E6EDF6]">
                    {SCREENING_VIDEOS.map((item, idx) => {
                      const isCurrent = item.id === activeVideo.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectVideo(item.id)}
                          className={`group flex w-full items-center gap-3.5 px-4 py-3 text-left transition-colors duration-200 ${
                            isCurrent
                              ? 'bg-white shadow-[inset_3px_0_0_#1449B8]'
                              : 'bg-transparent hover:bg-white/80'
                          }`}
                        >
                          <div className="relative h-13 w-22 shrink-0 overflow-hidden rounded-[12px] border border-[#DCE6F5] bg-[#12151C]">
                            <SafeImage
                              src={item.coverUrl}
                              alt={item.title[lang]}
                              fallbackTag={item.brand.en}
                              tone="dark"
                              containerClassName="h-full w-full"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span
                              className={`absolute top-1 left-1 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                                isCurrent
                                  ? 'bg-[#1449B8] text-white'
                                  : 'bg-[#12151C]/80 text-white'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <p
                              className={`truncate font-mono text-[10.5px] font-medium ${
                                isCurrent ? 'text-[#1449B8]' : 'text-[#7D889B]'
                              }`}
                            >
                              {item.brand[lang]}
                            </p>
                            <p
                              className={`mt-0.5 line-clamp-2 text-[12.5px] leading-snug ${
                                isCurrent
                                  ? 'font-bold text-[#12151C]'
                                  : 'font-semibold text-[#4A5568] group-hover:text-[#12151C]'
                              }`}
                            >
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

            {/* TAB 2: Commercial Poster Grid + Continuous Lightbox */}
            {activeTab === 'poster' && (
              <motion.div
                key="tab-poster"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {SCREENING_POSTERS.map((poster, idx) => (
                    <article
                      key={poster.id}
                      className="gallery-card gallery-card-hover flex flex-col justify-between overflow-hidden rounded-[24px] p-4"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(posterLightboxItems, idx)}
                        className="group relative block w-full overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] text-left"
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
                          tone="light"
                          containerClassName="aspect-[4/3] w-full"
                          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            poster.id === 'doorbell-4pro'
                              ? 'object-top'
                              : 'object-center'
                          }`}
                        />
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#12151C]/75 px-3 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-md">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>{lang === 'zh' ? '大图审视' : 'Inspect'}</span>
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between px-1 pt-4">
                        <div>
                          <p className="font-mono text-[11px] font-semibold text-[#7D889B] tabular-nums">
                            <span className="text-[#D4830A]">0{idx + 1}</span>
                            <span className="mx-1.5 text-[#C8D8EE]">·</span>
                            <span>{poster.series[lang]}</span>
                          </p>
                          <h3 className="mt-1.5 text-[15.5px] font-bold leading-snug tracking-[-0.015em] text-[#12151C]">
                            {poster.title[lang]}
                          </h3>
                        </div>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-[1.68] text-[#525D70]">
                          {poster.note[lang]}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] px-5 py-4 text-xs text-[#525D70]">
                  <span>
                    {lang === 'zh'
                      ? '点击任意海报进入连续灯箱审视（支持 ← / → 方向键连续切图与 ESC 退出）。'
                      : 'Click any plate for continuous lightbox inspection (← / → arrows to step, ESC to close).'}
                  </span>
                  <a
                    href={PORTFOLIO_URLS.posterCollection}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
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

            {/* TAB 3: Official 4K Website Exhibits */}
            {activeTab === 'website' && (
              <motion.div
                key="tab-website"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-5 lg:grid-cols-3"
              >
                {SCREENING_WEBSITES.map((site, idx) => (
                  <article
                    key={site.id}
                    className="gallery-card gallery-card-hover flex flex-col justify-between overflow-hidden rounded-[24px] p-5"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(webLightboxItems, idx)}
                        className="group relative block w-full overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] text-left"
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
                          tone="light"
                          containerClassName="aspect-[16/10] w-full"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#12151C]/75 px-3 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-md">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>{lang === 'zh' ? '放大预览' : 'Inspect'}</span>
                        </span>
                      </button>

                      <div className="pt-4">
                        <p className="font-mono text-[11px] font-semibold text-[#7D889B] tabular-nums">
                          <span className="text-[#D4830A]">0{idx + 1}</span>
                          <span className="mx-1.5 text-[#C8D8EE]">·</span>
                          <span>{site.tag[lang]}</span>
                        </p>
                        <h3 className="mt-1.5 text-base font-bold leading-snug tracking-[-0.015em] text-[#12151C]">
                          {site.title[lang]}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.72] text-[#525D70]">
                          {site.description[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[#E6EDF6] pt-4">
                      <a
                        href={site.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95"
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
      </div>
    </section>
  );
}
