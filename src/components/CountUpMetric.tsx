import { useEffect, useMemo, useRef, useState } from 'react';

interface CountUpMetricProps {
  text: string;
  className?: string;
}

interface Segment {
  kind: 'text' | 'number';
  raw: string;
  value?: number;
  decimals?: number;
  hasCommas?: boolean;
}

function parseSegments(input: string): Segment[] {
  const regex = /\d[\d,]*(?:\.\d+)?/g;
  const result: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      result.push({ kind: 'text', raw: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    const clean = raw.replace(/,/g, '');
    const dotIdx = clean.indexOf('.');
    result.push({
      kind: 'number',
      raw,
      value: parseFloat(clean),
      decimals: dotIdx >= 0 ? clean.length - dotIdx - 1 : 0,
      hasCommas: raw.includes(','),
    });
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < input.length) {
    result.push({ kind: 'text', raw: input.slice(lastIndex) });
  }

  return result;
}

function formatNumber(val: number, decimals: number, hasCommas: boolean): string {
  const fixed = val.toFixed(decimals);
  if (!hasCommas) return fixed;
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;
}

export function CountUpMetric({ text, className = '' }: CountUpMetricProps) {
  const segments = useMemo(() => parseSegments(text), [text]);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const [progress, setProgress] = useState(1);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setProgress(1);
      return;
    }

    hasAnimatedRef.current = false;
    setProgress(0);

    let rafId = 0;
    const durationMs = 720;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - startTime) / durationMs);
        // Trakyo cubic-out curve: 1 - (1 - t)^3
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setProgress(eased);
        if (elapsed < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [text]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text' || seg.value === undefined) {
          return <span key={idx}>{seg.raw}</span>;
        }
        const current = progress >= 0.999 ? seg.value : seg.value * progress;
        return (
          <span key={idx}>
            {formatNumber(current, seg.decimals ?? 0, Boolean(seg.hasCommas))}
          </span>
        );
      })}
    </span>
  );
}
