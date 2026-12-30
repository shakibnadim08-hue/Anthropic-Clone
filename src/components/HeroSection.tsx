import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface HeroSectionProps {
  onOpenDoc: (docId: string) => void;
  onOpenTryClaude: () => void;
}

/** Expanding hero panel with a restrained image parallax effect. */
export function HeroSection({ onOpenDoc, onOpenTryClaude }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const expandOuterRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const brainLayerRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const outer = expandOuterRef.current;
      const card = cardRef.current;
      const brainLayer = brainLayerRef.current;
      const textLayer = textLayerRef.current;
      if (!outer || !card) return;

      const vw = window.innerWidth;
      const basePad = vw >= 1024 ? 100 : vw >= 640 ? 32 : 20;
      const extraWide = Math.max(0, (vw - 1920) / 2);
      const maxInset = basePad + extraWide;

      const rect = outer.getBoundingClientRect();
      const headerHeight = 76;

      const startY = Math.max(260, Math.min(440, window.innerHeight * 0.42));
      const endY = headerHeight + 8;
      const rawExpand = (startY - rect.top) / Math.max(1, startY - endY);
      const expand = Math.max(0, Math.min(1, rawExpand));
      const easedExpand = expand * expand * (3 - 2 * expand);

      const currentInset = maxInset * (1 - easedExpand);
      outer.style.paddingLeft = `${currentInset.toFixed(2)}px`;
      outer.style.paddingRight = `${currentInset.toFixed(2)}px`;
      card.style.borderRadius = `${(4 * (1 - easedExpand)).toFixed(2)}px`;

      const travelRange = rect.height + window.innerHeight * 0.5;
      const rawParallax = (window.innerHeight - rect.top) / Math.max(1, travelRange);
      const p = Math.max(0, Math.min(1, rawParallax));

      if (brainLayer) {
        const shiftY = (p - 0.35) * 44;
        const scale = 1.0 + easedExpand * 0.045;
        brainLayer.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (textLayer) {
        const textShiftY = -Math.max(0, p - 0.48) * 34;
        textLayer.style.transform = `translate3d(0, ${textShiftY.toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="w-full pt-8 sm:pt-12">
      {/* Intro Mixed-Typography Statement (stays aligned within container margins) */}
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-[100px]">
        <h1 className="max-w-[1520px] text-balance text-[clamp(2rem,3.6vw,3.45rem)] leading-[1.13] tracking-[-0.025em] text-[#141413]">
          <span className="font-sans font-semibold">
            AI research and products that put safety at the frontier.
          </span>{' '}
          <span className="font-serif font-light tracking-[-0.015em]">
            AI will have a vast impact on the world. Anthropic is a public benefit corporation dedicated to securing its benefits and mitigating its risks.
          </span>
        </h1>
      </div>

      {/* Scroll-Expanding Hero Canvas: Inset at scrollY=0 -> Full 100vw edge-to-edge as scrolled into view */}
      <div
        ref={expandOuterRef}
        className="mt-11 w-full sm:mt-14"
        style={{
          paddingLeft: 'clamp(20px, 5.2vw, 100px)',
          paddingRight: 'clamp(20px, 5.2vw, 100px)',
        }}
      >
        <div
          ref={cardRef}
          className="relative h-[calc(100vh-76px)] min-h-[600px] max-h-[860px] w-full overflow-hidden rounded-[4px] bg-[#040404]"
        >
          {/* Parallax MRI Brain Layer */}
          <div
            ref={brainLayerRef}
            className="pointer-events-none absolute inset-[-6%_0_-4%_0] will-change-transform"
          >
            <img
              src="/assets/images/hero-brain.png"
              alt="Grayscale cross-section MRI visualization behind Claude Opus 5.6 and Sonnet 5.6 announcement"
              className={`h-full w-full object-cover object-bottom ${
                isPlaying ? 'animate-brain-pulse' : ''
              }`}
            />
          </div>

          {/* Crisp CRT Scanline Texture + Gentle Contrast Vignette */}
          <div className="hero-scanlines pointer-events-none absolute inset-0 opacity-35" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040404]/78 via-[#040404]/22 to-[#040404]/28" />

          {/* Centered Editorial Content */}
          <div
            ref={textLayerRef}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center will-change-transform"
          >
            <div className="-mt-[6vh] flex flex-col items-center sm:-mt-[4vh]">
              <h2 className="font-serif text-[clamp(3rem,6.3vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#faf9f5] drop-shadow-[0_2px_22px_rgba(0,0,0,0.45)]">
                <span className="block -translate-x-[3%] sm:-translate-x-[4.5%]">
                  Claude Opus 5.6
                </span>
                <span className="block translate-x-[4%] sm:translate-x-[7.5%]">
                  and Sonnet 5.6
                </span>
              </h2>

              <p className="mt-12 font-sans text-[18px] font-normal leading-[1.35] tracking-[-0.01em] text-[#f0eee6] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:mt-16 sm:text-[22px] lg:mt-[76px]">
                More intelligent models for
                <br />
                coding, analysis, and visual work.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDoc('opus-sonnet-56')}
                  className="inline-flex h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[#faf9f5] px-7 text-[15px] font-medium text-[#141413] transition-colors duration-150 hover:bg-[#e9e6dc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  Read more
                </button>
                <button
                  type="button"
                  onClick={onOpenTryClaude}
                  className="inline-flex h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-white/15 bg-[#2d2d2a]/90 px-7 text-[15px] font-medium text-[#faf9f5] backdrop-blur-sm transition-colors duration-150 hover:bg-[#3c3c38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  Try Claude
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-Right Subtle Motion Toggle */}
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause ambient motion' : 'Play ambient motion'}
            title={isPlaying ? 'Pause motion' : 'Play motion'}
            className="absolute bottom-5 right-5 z-20 inline-flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border border-white/25 bg-black/45 text-[#faf9f5] backdrop-blur-sm transition-colors duration-150 hover:border-white/45 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:bottom-6 sm:right-6"
          >
            {isPlaying ? (
              <Play className="h-4 w-4 fill-transparent" strokeWidth={1.6} />
            ) : (
              <Pause className="h-4 w-4 fill-transparent" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
