import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { LightboxGalleryState } from '../App';
import type { Lang } from '../data/dossierData';

interface LightboxModalProps {
  state: LightboxGalleryState | null;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (nextIdx: number) => void;
}

export function LightboxModal({
  state,
  lang,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const hasMultiple = Boolean(state && state.items.length > 1);
  const currentAsset = state ? state.items[state.index] : null;

  useEffect(() => {
    if (!state) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && state.items.length > 1) {
        onChangeIndex(state.index - 1);
      } else if (event.key === 'ArrowRight' && state.items.length > 1) {
        onChangeIndex(state.index + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {state && currentAsset && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={currentAsset.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-[#DCE6F5] bg-white shadow-[0_32px_90px_-24px_rgba(0,0,0,0.5)]"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                {hasMultiple && (
                  <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums shrink-0">
                    {String(state.index + 1).padStart(2, '0')} /{' '}
                    {String(state.items.length).padStart(2, '0')}
                  </span>
                )}
                {hasMultiple && (
                  <span aria-hidden="true" className="text-[#C8D8EE]">
                    ·
                  </span>
                )}
                <h3 className="truncate text-sm font-bold text-[#12151C]">
                  {currentAsset.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {currentAsset.evidenceUrl && (
                  <a
                    href={currentAsset.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden min-h-[34px] items-center gap-1 rounded-full border border-[#DCE6F5] bg-white px-3.5 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white sm:inline-flex"
                  >
                    <span>
                      {currentAsset.evidenceLabel ??
                        (lang === 'zh' ? '查看原案' : 'Source')}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === 'zh' ? '关闭灯箱' : 'Close lightbox'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12151C] text-white transition-colors duration-200 hover:bg-[#1449B8] active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Central Image Stage with Prev / Next Navigation */}
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden bg-[#12151C] p-4 sm:p-6">
              <img
                key={currentAsset.src}
                src={currentAsset.src}
                alt={currentAsset.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex(state.index - 1)}
                    aria-label={lang === 'zh' ? '上一张' : 'Previous image'}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#12151C]/75 text-white backdrop-blur-md transition-all duration-200 hover:border-[#F0A52B] hover:bg-[#1449B8] active:scale-95 sm:left-5"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex(state.index + 1)}
                    aria-label={lang === 'zh' ? '下一张' : 'Next image'}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#12151C]/75 text-white backdrop-blur-md transition-all duration-200 hover:border-[#F0A52B] hover:bg-[#1449B8] active:scale-95 sm:right-5"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & Keyboard Hint Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] bg-white px-5 py-3.5 text-xs">
              <p className="max-w-2xl leading-relaxed text-[#525D70]">
                {currentAsset.caption}
              </p>
              <span className="font-mono text-[11px] text-[#7D889B] shrink-0">
                {hasMultiple
                  ? lang === 'zh'
                    ? '← / → 切换 · ESC 关闭'
                    : '← / → Step · ESC Close'
                  : lang === 'zh'
                    ? 'ESC 关闭'
                    : 'ESC Close'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
