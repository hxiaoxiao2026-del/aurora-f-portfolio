import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'screening',
      'jd-alignment',
      'campaigns',
      'launch-study',
      'career',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-18% 0px -58% 0px',
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: '#screening', label: lang === 'zh' ? '作品展厅' : 'Exhibition' },
    { href: '#jd-alignment', label: lang === 'zh' ? '核心能力' : 'Capabilities' },
    { href: '#campaigns', label: lang === 'zh' ? '代表战役' : 'Campaigns' },
    { href: '#launch-study', label: lang === 'zh' ? '发布研究' : 'Research' },
    { href: '#career', label: lang === 'zh' ? '履历脉络' : 'Experience' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200 ${
        isScrolled
          ? 'border-[#E6EDF6] bg-white/88 shadow-[0_8px_28px_-22px_rgba(20,56,128,0.18)]'
          : 'border-[#E6EDF6]/75 bg-white/78'
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-Line Brand Wordmark */}
        <a
          href="#top"
          onClick={onCloseMobileMenu}
          className="text-[17px] font-extrabold tracking-[-0.03em] text-[#12151C] whitespace-nowrap shrink-0"
        >
          {UI_COPY.brandName[lang]}
        </a>

        {/* Zone 2: 5 Concise Single-Line Anchor Links with Amber Active Underline */}
        <nav
          aria-label={lang === 'zh' ? '主导航' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-[13.5px] font-medium"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-semibold text-[#12151C]'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#D4830A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Signature Glass-Ceramic Tactile Capsule CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={onCloseMobileMenu}
            className="tactile-capsule inline-flex h-10 items-center gap-2.5 rounded-full py-1 pr-1.5 pl-4 text-xs font-semibold text-[#12151C] hover:text-[#1449B8] whitespace-nowrap shrink-0"
          >
            <span>{UI_COPY.nav.cta[lang]}</span>
            <span className="tactile-orb flex h-7 w-7 items-center justify-center rounded-full text-white">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6EDF6] bg-white text-[#12151C] transition-colors duration-150 hover:bg-[#F3F7FD] active:scale-95 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 2px Royal Blue → Editorial Amber Reading Progress Rail */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#EDF3FC]">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#1449B8] to-[#D4830A] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E6EDF6] bg-white/98 px-5 py-4 text-[#12151C] backdrop-blur-xl md:hidden">
          <nav className="flex flex-col divide-y divide-[#E6EDF6]">
            {navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobileMenu}
                className="flex min-h-[46px] items-center justify-between px-1 text-sm font-semibold text-[#12151C] transition-colors duration-150 hover:text-[#1449B8]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#E6EDF6] pt-3.5">
            <span className="text-xs text-[#7D889B]">
              {lang === 'zh' ? '切换语言' : 'Language'}
            </span>
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-[#F3F7FD] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('zh')}
                className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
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
                className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#12151C] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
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
