import { useEffect, useState } from 'react';
import { CampaignsSection } from './components/CampaignsSection';
import { CareerCraftSection } from './components/CareerCraftSection';
import { ContactArchiveSection } from './components/ContactArchiveSection';
import { HeroSection } from './components/HeroSection';
import { JdAlignmentSection } from './components/JdAlignmentSection';
import { LightboxModal } from './components/LightboxModal';
import { ScreeningRoomSection } from './components/ScreeningRoomSection';
import { TopBar } from './components/TopBar';
import type { Lang, LightboxAsset } from './data/dossierData';

export default function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);
  const [focusedCase, setFocusedCase] = useState<{
    id: string;
    seq: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  const handleJumpToCase = (id: string) => {
    setFocusedCase((prev) => ({ id, seq: (prev?.seq ?? 0) + 1 }));
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#0C0D10]">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <main>
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onOpenLightbox={setLightboxAsset}
        />
        <ScreeningRoomSection lang={lang} onOpenLightbox={setLightboxAsset} />
        <JdAlignmentSection lang={lang} onJumpToCase={handleJumpToCase} />
        <CampaignsSection
          lang={lang}
          onOpenLightbox={setLightboxAsset}
          focusedCase={focusedCase}
        />
        <CareerCraftSection lang={lang} />
        <ContactArchiveSection lang={lang} />
      </main>

      <LightboxModal
        asset={lightboxAsset}
        lang={lang}
        onClose={() => setLightboxAsset(null)}
      />
    </div>
  );
}
