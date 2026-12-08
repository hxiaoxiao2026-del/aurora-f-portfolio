import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { TopBar } from './components/TopBar';
import {
  CAMPAIGN_STUDIES,
  type Lang,
  type LightboxAsset,
} from './data/dossierData';

const ScreeningRoomSection = lazy(() =>
  import('./components/ScreeningRoomSection').then((m) => ({
    default: m.ScreeningRoomSection,
  }))
);
const JdAlignmentSection = lazy(() =>
  import('./components/JdAlignmentSection').then((m) => ({
    default: m.JdAlignmentSection,
  }))
);
const CampaignsSection = lazy(() =>
  import('./components/CampaignsSection').then((m) => ({
    default: m.CampaignsSection,
  }))
);
const FlagshipLaunchPlaybook = lazy(() =>
  import('./components/FlagshipLaunchPlaybook').then((m) => ({
    default: m.FlagshipLaunchPlaybook,
  }))
);
const CareerCraftSection = lazy(() =>
  import('./components/CareerCraftSection').then((m) => ({
    default: m.CareerCraftSection,
  }))
);
const ContactArchiveSection = lazy(() =>
  import('./components/ContactArchiveSection').then((m) => ({
    default: m.ContactArchiveSection,
  }))
);
const CampaignDetailModal = lazy(() =>
  import('./components/CampaignDetailModal').then((m) => ({
    default: m.CampaignDetailModal,
  }))
);
const LightboxModal = lazy(() =>
  import('./components/LightboxModal').then((m) => ({
    default: m.LightboxModal,
  }))
);

export interface LightboxGalleryState {
  items: LightboxAsset[];
  index: number;
}

function SectionSkeleton({ id }: { id: string }) {
  return (
    <section
      id={id}
      aria-busy="true"
      className="scroll-mt-[66px] border-t border-[#E6EDF6] bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-4 w-36 rounded bg-[#EDF3FC]" />
        <div className="mt-3 h-9 w-72 max-w-full rounded bg-[#EDF3FC]" />
        <div className="mt-8 h-64 w-full rounded-[24px] bg-[#F7FAFF]" />
      </div>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxState, setLightboxState] =
    useState<LightboxGalleryState | null>(null);
  const [activeCampaignId, setActiveCampaignId] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 640);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenLightbox = (
    assetOrItems: LightboxAsset | LightboxAsset[],
    startIndex = 0
  ) => {
    const items = Array.isArray(assetOrItems) ? assetOrItems : [assetOrItems];
    setLightboxState({
      items,
      index: Math.max(0, Math.min(startIndex, items.length - 1)),
    });
  };

  const handleJumpToCase = (id: string) => {
    setActiveCampaignId(id);
  };

  const activeCampaignIndex = activeCampaignId
    ? CAMPAIGN_STUDIES.findIndex((c) => c.id === activeCampaignId)
    : -1;
  const activeCampaign =
    activeCampaignIndex >= 0 ? CAMPAIGN_STUDIES[activeCampaignIndex] : null;

  return (
    <div className="min-h-screen bg-white text-[#12151C]">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <main>
        <HeroSection lang={lang} onChangeLang={setLang} />
        <Suspense fallback={<SectionSkeleton id="screening" />}>
          <ScreeningRoomSection
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
          />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="jd-alignment" />}>
          <JdAlignmentSection
            lang={lang}
            onJumpToCase={handleJumpToCase}
            onOpenLightbox={handleOpenLightbox}
          />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="campaigns" />}>
          <CampaignsSection
            lang={lang}
            onOpenCampaign={(id) => setActiveCampaignId(id)}
            onOpenLightbox={handleOpenLightbox}
          />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="playbook" />}>
          <FlagshipLaunchPlaybook lang={lang} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="career" />}>
          <CareerCraftSection lang={lang} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton id="contact" />}>
          <ContactArchiveSection lang={lang} />
        </Suspense>
      </main>

      {/* Progressive Disclosure 4-Part Campaign Modal (loaded only when opened) */}
      {activeCampaign && (
        <Suspense fallback={null}>
          <CampaignDetailModal
            study={activeCampaign}
            lang={lang}
            currentIndex={activeCampaignIndex}
            totalCount={CAMPAIGN_STUDIES.length}
            onClose={() => setActiveCampaignId(null)}
            onNavigate={(nextIndex) => {
              const wrapped =
                (nextIndex + CAMPAIGN_STUDIES.length) % CAMPAIGN_STUDIES.length;
              setActiveCampaignId(CAMPAIGN_STUDIES[wrapped].id);
            }}
            onOpenLightbox={handleOpenLightbox}
          />
        </Suspense>
      )}

      {/* Continuous Keyboard-Navigable Gallery Lightbox (loaded only when opened) */}
      {lightboxState && (
        <Suspense fallback={null}>
          <LightboxModal
            state={lightboxState}
            lang={lang}
            onClose={() => setLightboxState(null)}
            onChangeIndex={(nextIdx) =>
              setLightboxState((prev) =>
                prev
                  ? {
                      ...prev,
                      index:
                        (nextIdx + prev.items.length) % prev.items.length,
                    }
                  : null
              )
            }
          />
        </Suspense>
      )}

      {/* Floating Bottom-Right Glass-Ceramic Back-to-Top Capsule (>640px) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'zh' ? '返回顶部' : 'Back to top'}
        className={`fixed right-5 bottom-5 z-30 inline-flex h-11 items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-4 text-xs font-semibold text-[#12151C] shadow-[0_14px_34px_-14px_rgba(20,56,128,0.28)] backdrop-blur-xl transition-all duration-200 hover:border-[#C8D8EE] hover:text-[#1449B8] active:scale-95 ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
        <span className="hidden sm:inline">
          {lang === 'zh' ? '返回顶部' : 'Top'}
        </span>
      </button>
    </div>
  );
}
