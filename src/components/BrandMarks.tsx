import { useLayoutEffect, useRef, useState } from 'react';

interface BrandMarkProps {
  className?: string;
}

interface KineticLogoProps {
  compact: boolean;
  className?: string;
}

/**
 * Full "ANTHROP\C" wordmark with the signature forward-slanted A-slash geometry.
 */
export function AnthropicWordmark({ className = 'h-[17px] w-auto' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center font-sans font-bold tracking-[0.04em] leading-none select-none ${className}`}
      aria-label="Anthropic"
    >
      <span className="text-[1.22em] tracking-[0.03em]">ANTHROP</span>
      <svg
        viewBox="0 0 12 18"
        fill="none"
        className="h-[0.98em] w-auto mx-[0.02em] -translate-y-[0.01em]"
        aria-hidden="true"
      >
        <path d="M1.2 1.2H4.2L10.8 16.8H7.8L1.2 1.2Z" fill="currentColor" />
      </svg>
      <span className="text-[1.22em] tracking-[0.03em]">C</span>
    </span>
  );
}

/**
 * Compact "A\" monogram.
 */
export function AnthropicMonogram({ className = 'h-[19px] w-auto' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 30 22"
      fill="none"
      className={className}
      aria-label="Anthropic"
    >
      <path
        d="M11.6 1.5H7.8L0.8 20.5H4.9L6.4 16.3H13.0L14.5 20.5H18.6L11.6 1.5ZM7.5 13.0L9.7 6.8L11.9 13.0H7.5Z"
        fill="currentColor"
      />
      <path d="M17.2 1.5H21.2L28.2 20.5H24.2L17.2 1.5Z" fill="currentColor" />
    </svg>
  );
}

/** Animates the full wordmark into a compact monogram as the header scrolls. */
export function AnthropicKineticLogo({
  compact,
  className = 'text-[18.5px]',
}: KineticLogoProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const aRef = useRef<HTMLSpanElement | null>(null);
  const slashRef = useRef<HTMLSpanElement | null>(null);
  const [offsets, setOffsets] = useState({ shiftA: 42.5, shiftSlash: -31.5 });

  useLayoutEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const aEl = aRef.current;
      const slashEl = slashRef.current;
      if (!container || !aEl || !slashEl) return;

      const cRect = container.getBoundingClientRect();
      const aRect = aEl.getBoundingClientRect();
      const sRect = slashEl.getBoundingClientRect();

      const cCenter = cRect.left + cRect.width / 2;
      const aOffsetLeft = aEl.offsetLeft + aEl.offsetWidth / 2 - container.offsetWidth / 2;
      const sOffsetLeft = slashEl.offsetLeft + sRect.width / 2 - container.offsetWidth / 2;

      const pairGap = 0.5; // crisp tight kerning matching the live A\ monogram
      const totalPairWidth = aRect.width + pairGap + sRect.width;
      const targetACenter = -totalPairWidth / 2 + aRect.width / 2;
      const targetSCenter = totalPairWidth / 2 - sRect.width / 2;

      if (Number.isFinite(cCenter) && aRect.width > 0 && sRect.width > 0) {
        setOffsets({
          shiftA: targetACenter - aOffsetLeft,
          shiftSlash: targetSCenter - sOffsetLeft,
        });
      }
    };

    measure();
    // Re-measure after fonts load so the compact mark stays centered.
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const transformTransition = compact
    ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 140ms'
    : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 0ms';

  const fadeTransition = compact
    ? 'opacity 180ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
    : 'opacity 220ms cubic-bezier(0.4, 0, 0.2, 1) 160ms';

  return (
    <span
      ref={containerRef}
      aria-label="Anthropic"
      className={`relative inline-flex items-center font-sans font-bold leading-none tracking-[0.03em] text-[#141413] select-none ${className}`}
    >
      <span
        ref={aRef}
        className="inline-block will-change-transform"
        style={{
          transform: compact ? `translate3d(${offsets.shiftA}px, 0, 0)` : 'translate3d(0, 0, 0)',
          transition: transformTransition,
        }}
      >
        A
      </span>

      <span
        className="inline-block will-change-[opacity]"
        style={{
          opacity: compact ? 0 : 1,
          transition: fadeTransition,
        }}
      >
        NTHROP
      </span>

      <span
        ref={slashRef}
        className="mx-[0.025em] inline-flex items-center will-change-transform"
        style={{
          transform: compact
            ? `translate3d(${offsets.shiftSlash}px, 0, 0)`
            : 'translate3d(0, 0, 0)',
          transition: transformTransition,
        }}
      >
        <svg
          viewBox="0 0 12 18"
          fill="none"
          aria-hidden="true"
          className="h-[0.73em] w-auto -translate-y-[0.01em]"
        >
          <path d="M1.2 1.2H4.2L10.8 16.8H7.8L1.2 1.2Z" fill="currentColor" />
        </svg>
      </span>

      <span
        className="inline-block will-change-[opacity]"
        style={{
          opacity: compact ? 0 : 1,
          transition: fadeTransition,
        }}
      >
        C
      </span>
    </span>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.12V8.88L15.4 12 10 15.12Z" />
    </svg>
  );
}

export function XSocialIcon({ className = 'w-4 h-4' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-[18px] h-[18px]' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3ZM8.7 18.2H6V9.7h2.7v8.5ZM7.35 8.53a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM18.2 18.2h-2.7v-4.14c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19v4.21h-2.7V9.7h2.59v1.16h.04a2.84 2.84 0 0 1 2.55-1.4c2.73 0 3.23 1.8 3.23 4.14v4.6Z" />
    </svg>
  );
}
