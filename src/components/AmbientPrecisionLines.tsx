import { useEffect, useRef } from 'react';

interface AmbientPrecisionLinesProps {
  className?: string;
  lineColor?: string;
}

interface OpticalLine {
  x: number;
  width: number;
  baseY: number;
  thickness: number;
  phase: number;
  opacityPhase: number;
  speed: number;
  opacitySpeed: number;
  amplitude: number;
  baseOpacity: number;
  opacityRange: number;
}

export function AmbientPrecisionLines({
  className = '',
  lineColor = '192, 217, 224',
}: AmbientPrecisionLinesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let lines: OpticalLine[] = [];
    let width = 0;
    let height = 0;

    const initLines = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 240);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const segmentWidth = 96;
      const count = Math.ceil(width / segmentWidth) + 2;
      lines = Array.from({ length: count }, (_, idx) => {
        // Deterministic pseudo-random seed for calm architectural composition
        const s1 = Math.sin(idx * 12.9898) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(idx * 78.233 + 1.7) * 43758.5453;
        const r2 = s2 - Math.floor(s2);
        const s3 = Math.sin(idx * 39.425 + 4.2) * 43758.5453;
        const r3 = s3 - Math.floor(s3);

        return {
          x: idx * segmentWidth - segmentWidth * 0.35,
          width: segmentWidth * (0.65 + r1 * 0.5),
          baseY: height * (0.08 + r2 * 0.84),
          thickness: 1 + r3 * 1.25,
          phase: r1 * Math.PI * 2,
          opacityPhase: r2 * Math.PI * 2,
          speed: 0.32 + r3 * 0.38,
          opacitySpeed: 0.18 + r1 * 0.22,
          amplitude: 8 + r2 * 18,
          baseOpacity: 0.08 + r3 * 0.16,
          opacityRange: 0.06 + r1 * 0.08,
        };
      });
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const line of lines) {
        const y = line.baseY + Math.sin(timeSec * line.speed + line.phase) * line.amplitude;
        const alpha = Math.max(
          0.03,
          line.baseOpacity +
            Math.sin(timeSec * line.opacitySpeed + line.opacityPhase) *
              line.opacityRange
        );

        const grad = ctx.createLinearGradient(line.x, y, line.x + line.width, y);
        grad.addColorStop(0, `rgba(${lineColor}, 0)`);
        grad.addColorStop(0.25, `rgba(${lineColor}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(${lineColor}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${lineColor}, 0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(line.x, y, line.width, line.thickness);
      }
    };

    initLines();

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        drawFrame((now - start) / 1000);
        animationFrameId = window.requestAnimationFrame(tick);
      };
      animationFrameId = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      initLines();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [lineColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
