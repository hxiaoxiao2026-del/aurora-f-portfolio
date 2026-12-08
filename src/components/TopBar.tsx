import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_COPY, type Lang } from '../data/dossierData';

interface TopBarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function TopBar({
  lang,
  onChangeLang,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: TopBarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = ['screening', 'jd-alignment', 'campaigns', 'career'];
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
      setIsScrolled(window.scrollY > 16);

      const probeY = window.scrollY + 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#screening', label: UI_COPY.nav.screening[lang] },
    { href: '#jd-alignment', label: UI_COPY.nav.alignment[lang] },
    { href: '#campaigns', label: UI_COPY.nav.campaigns[lang] },
    { href: '#career', label: UI_COPY.nav.career[lang] },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-200 ${
        isScrolled
          ? 'border-[#DFDDD6] bg-[#F9F8F4]/92 shadow-[0_6px_24px_-16px_rgba(12,13,16,0.16)]'
          : 'border-[#E6E3DC]/80 bg-[#FCFBF8]/82'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1220px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Editorial Wordmark */}
        <a
          href="#top"
          onClick={onCloseMobileMenu}
          className="font-serif text-xl font-semibold tracking-tight text-[#0C0D10] whitespace-nowrap shrink-0"
        >
          {UI_COPY.brandName[lang]}
        </a>

        {/* Zone 2: 4 clean single-line text nav links with scroll-spy indicator */}
        <nav
          aria-label={lang === 'zh' ? '主导航' : 'Primary navigation'}
          className="hidden md:flex items-center gap-8 text-[13px] font-medium"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`border-b py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#1D3B66] text-[#0C0D10]'
                    : 'border-transparent text-[#5A5955] hover:border-[#1D3B66]/50 hover:text-[#0C0D10]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary pill CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={onCloseMobileMenu}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#0C0D10] px-4.5 text-xs font-medium tracking-wide text-[#F9F8F5] transition-colors duration-150 hover:bg-[#1D3B66] whitespace-nowrap shrink-0"
          >
            {UI_COPY.nav.cta[lang]}
          </a>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'zh'
                  ? '关闭导航菜单'
                  : 'Close menu'
                : lang === 'zh'
                  ? '打开导航菜单'
                  : 'Open menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#0C0D10] transition-colors duration-150 hover:bg-[#F1EFEA] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Monograph Reading Progress Rail (compositor-only scaleX) */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full w-full origin-left bg-[#1D3B66] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DFDDD6] bg-[#F9F8F5]/98 px-4 py-4 text-[#0C0D10] backdrop-blur-md md:hidden">
          <nav className="flex flex-col divide-y divide-[#EAE8E1]">
            {navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobileMenu}
                className="flex min-h-[46px] items-center justify-between px-1 text-sm font-medium text-[#0C0D10] transition-colors duration-150 hover:text-[#1D3B66]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#5A5955] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#DFDDD6] pt-3.5">
            <span className="text-xs text-[#5A5955]">
              {lang === 'zh' ? '切换语言' : 'Language'}
            </span>
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center gap-1 rounded-sm border border-[#DFDDD6] bg-[#F1EFEA] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('zh')}
                className={`min-h-[36px] rounded-xs px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  lang === 'zh'
                    ? 'bg-[#0C0D10] text-[#F9F8F5]'
                    : 'text-[#5A5955] hover:text-[#0C0D10]'
                }`}
              >
                中文
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`min-h-[36px] rounded-xs px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#0C0D10] text-[#F9F8F5]'
                    : 'text-[#5A5955] hover:text-[#0C0D10]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
