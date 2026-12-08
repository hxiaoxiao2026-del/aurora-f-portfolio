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
  tone = 'dark',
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
            ? 'bg-[#12141A] text-[#F9F8F5]'
            : 'bg-[#ECEAE3] text-[#0C0D10]'
        } ${containerClassName}`}
      >
        <span className="font-serif text-lg font-medium tracking-tight opacity-90">
          {fallbackTag}
        </span>
        <span className="mt-1.5 font-mono text-[10px] tracking-wider opacity-55">
          Archival Plate · Portfolio Reference
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        tone === 'dark' ? 'bg-[#12141A]' : 'bg-[#ECEAE3]'
      } ${containerClassName}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            tone === 'dark' ? 'bg-[#161922]' : 'bg-[#E7E4DC]'
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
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
