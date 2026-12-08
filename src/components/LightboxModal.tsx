import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Lang, LightboxAsset } from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  asset: LightboxAsset | null;
  lang: Lang;
  onClose: () => void;
}

const WHITE_BG_HINTS = [
  'cover-a810',
  'cover-doorbell',
  'cover-bw500',
  'cover-peephole',
  'character-linework',
];

export function LightboxModal({ asset, lang, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!asset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [asset, onClose]);

  if (!asset) return null;

  const isLightPlate = WHITE_BG_HINTS.some((hint) => asset.src.includes(hint));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080A]/90 p-4 sm:p-8 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#0E0E12] text-[#F4F4F4] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg font-medium text-white">
              {asset.title}
            </h3>
            <p className="truncate text-xs text-white/55">{asset.caption}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {asset.evidenceUrl && (
              <a
                href={asset.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F4F4F4] px-4 text-xs font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DFDFDF] whitespace-nowrap shrink-0"
              >
                <span>
                  {asset.evidenceLabel ||
                    (lang === 'zh' ? '查看完整案例' : 'Open Full Case')}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'zh' ? '关闭预览' : 'Close preview'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-white transition-colors duration-150 hover:bg-white/[0.14]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`flex flex-1 items-center justify-center overflow-auto p-4 sm:p-6 ${
            isLightPlate ? 'bg-white' : 'bg-[#060608]'
          }`}
        >
          <SafeImage
            src={asset.src}
            alt={asset.title}
            fallbackTag={asset.fallbackTag}
            tone={isLightPlate ? 'light' : 'dark'}
            loading="eager"
            containerClassName="max-h-[70vh] w-full flex items-center justify-center"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
