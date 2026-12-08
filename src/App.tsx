import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CampaignDetailModal } from './components/CampaignDetailModal';
import { CampaignsSection } from './components/CampaignsSection';
import { CareerCraftSection } from './components/CareerCraftSection';
import { ContactArchiveSection } from './components/ContactArchiveSection';
import { FlagshipLaunchPlaybook } from './components/FlagshipLaunchPlaybook';
import { HeroSection } from './components/HeroSection';
import { JdAlignmentSection } from './components/JdAlignmentSection';
import { LightboxModal } from './components/LightboxModal';
import { ScreeningRoomSection } from './components/ScreeningRoomSection';
import { TopBar } from './components/TopBar';
import {
  CAMPAIGN_STUDIES,
  type Lang,
  type LightboxAsset,
} from './data/dossierData';

export interface LightboxGalleryState {
  items: LightboxAsset[];
  index: number;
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
        <ScreeningRoomSection
          lang={lang}
          onOpenLightbox={handleOpenLightbox}
        />
        <JdAlignmentSection
          lang={lang}
          onJumpToCase={handleJumpToCase}
          onOpenLightbox={handleOpenLightbox}
        />
        <CampaignsSection
          lang={lang}
          onOpenCampaign={(id) => setActiveCampaignId(id)}
          onOpenLightbox={handleOpenLightbox}
        />
        <FlagshipLaunchPlaybook lang={lang} />
        <CareerCraftSection lang={lang} />
        <ContactArchiveSection lang={lang} />
      </main>

      {/* Progressive Disclosure 4-Part Campaign Modal */}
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

      {/* Continuous Keyboard-Navigable Gallery Lightbox */}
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
