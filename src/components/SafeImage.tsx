import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTag: string;
  className?: string;
  containerClassName?: string;
  tone?: 'light' | 'dark';
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTag,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  tone = 'light',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center px-5 text-center select-none ${
          tone === 'dark'
            ? 'bg-[#12151C] text-[#F7FAFF]'
            : 'bg-[#F3F7FD] text-[#12151C]'
        } ${containerClassName}`}
      >
        <span className="text-base font-bold tracking-tight opacity-90">
          {fallbackTag}
        </span>
        <span className="mt-1.5 font-mono text-[10px] tracking-wider opacity-60">
          GALLERY PLATE · PORTFOLIO ARCHIVE
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        tone === 'dark' ? 'bg-[#12151C]' : 'bg-[#F3F7FD]'
      } ${containerClassName}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            tone === 'dark' ? 'bg-[#1A1F2B]' : 'bg-[#EDF3FC]'
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
