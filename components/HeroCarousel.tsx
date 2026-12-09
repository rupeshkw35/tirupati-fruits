"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { HeroContent } from "@/types/content";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </>
      )}
    </svg>
  );
}

const subscribeNoop = () => () => {};
const getMountedSnapshot = () => true;
const getMountedServerSnapshot = () => false;

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServerSnapshot = () => false;

export function HeroCarousel({ hero }: { hero: HeroContent }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getMountedSnapshot,
    getMountedServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const touchStartX = useRef<number | null>(null);

  const slideCount = hero.slides.length;
  const duration = hero.autoSlideMs || 4500;
  const autoplay = slideCount > 1 && !reducedMotion;

  const goNext = useCallback(() => {
    if (slideCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    if (slideCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const reveal = (delay: number) => ({
    className: `transition-all duration-700 ease-out motion-reduce:transition-none ${
      mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      id={hero.id}
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft") goPrev();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) < 50) return;
        if (delta < 0) goNext();
        else goPrev();
      }}
      className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden bg-slate-950 focus:outline-none sm:min-h-[92vh]"
    >
      <style>{`@keyframes hero-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      {/* Background slides with slow Ken Burns zoom */}
      <div className="absolute inset-0 z-0" aria-live={isPaused ? "polite" : "off"}>
        {hero.slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={`absolute inset-0 transition-transform ease-out motion-reduce:transition-none ${
                  isActive
                    ? "scale-100 duration-[8000ms]"
                    : "scale-110 duration-[1400ms]"
                }`}
              >
                {slide.type === "video" || slide.src.endsWith(".mp4") ? (
                  <video
                    src={slide.src}
                    aria-label={slide.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Layered overlays: tint, vignette, brand glow, grain */}
        <div className="absolute inset-0 bg-slate-950/55" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,6,23,0.75)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-950/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#16a34a]/25 via-slate-950/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16a34a]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
          aria-hidden="true"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-44 pt-24 text-center sm:px-16 sm:pb-40 lg:pt-32">
        <div {...reveal(100)}>
          <div className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#bbf7d0] sm:px-5 sm:text-xs sm:tracking-[0.18em] shadow-[0_8px_32px_-8px_rgba(22,163,74,0.5)] ring-1 ring-[#16a34a]/30 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
            </span>
            <span>{hero.badge}</span>
          </div>
        </div>

        <h1
          className={`text-balance break-words text-[2rem] font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl xl:text-[4.25rem] ${reveal(250).className}`}
          style={reveal(250).style}
        >
          <span className="block">
            {hero.titlePrefix}{" "}
            <span className="bg-gradient-to-r from-[#bbf7d0] via-[#4ade80] to-[#16a34a] bg-clip-text text-transparent">
              {hero.titleHighlight}
            </span>
          </span>
          {hero.titleLocation && (
            <span className="mt-1 block text-white/95">{hero.titleLocation}</span>
          )}
        </h1>

        <div {...reveal(400)}>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="hidden h-px w-12 shrink-0 bg-gradient-to-r from-transparent to-[#4ade80]/70 sm:block lg:w-16" />
            <p className="text-balance text-base font-semibold uppercase tracking-[0.12em] text-[#86efac] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-lg sm:tracking-[0.2em]">
              {hero.tagline}
            </p>
            <span className="hidden h-px w-12 shrink-0 bg-gradient-to-l from-transparent to-[#4ade80]/70 sm:block lg:w-16" />
          </div>
        </div>

        <p
          className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg ${reveal(550).className}`}
          style={reveal(550).style}
        >
          {hero.subtitle}
        </p>

        <div
          className={`mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row ${reveal(700).className}`}
          style={reveal(700).style}
        >
          <a
            href={hero.primaryCta.href}
            className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#22c55e] to-[#15803d] px-9 py-4 text-base font-semibold text-white shadow-[0_14px_40px_-10px_rgba(22,163,74,0.85)] ring-1 ring-white/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-10px_rgba(22,163,74,0.95)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80] sm:w-auto"
          >
            <span
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]"
              aria-hidden="true"
            />
            <span className="relative">{hero.primaryCta.label}</span>
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <a
            href={hero.secondaryCta.href}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/30 bg-white/10 px-9 py-4 text-base font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#4ade80]/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16a34a]/25 text-[#86efac] ring-1 ring-[#4ade80]/40 transition-colors duration-300 group-hover:bg-[#16a34a] group-hover:text-white">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span>{hero.secondaryCta.label}</span>
          </a>
        </div>
      </div>

      {/* Bottom control bar: counter, progress indicators, arrows */}
      {slideCount > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-gradient-to-t from-slate-950/60 to-transparent">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pb-16 pt-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:px-10 sm:py-6">
            <div className="hidden items-baseline gap-2 font-semibold tabular-nums text-white sm:flex">
              <span className="text-2xl">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-8 bg-white/30" />
              <span className="text-sm text-white/50">
                {String(slideCount).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5">
              {hero.slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={slide.alt}
                    aria-current={isActive}
                    className={`group relative h-6 cursor-pointer transition-all duration-500 focus:outline-none ${
                      isActive ? "w-9 sm:w-20" : "w-4 sm:w-8"
                    }`}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-colors group-hover:bg-white/45">
                      {isActive && (
                        <span
                          key={activeIndex}
                          onAnimationEnd={autoplay ? goNext : undefined}
                          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#86efac] to-[#22c55e]"
                          style={
                            autoplay
                              ? {
                                  animation: `hero-progress ${duration}ms linear forwards`,
                                  animationPlayState: isPaused
                                    ? "paused"
                                    : "running",
                                }
                              : undefined
                          }
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 sm:justify-self-end">
              <button
                type="button"
                onClick={goPrev}
                aria-label={hero.controls.prevLabel}
                className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#4ade80]/60 hover:bg-[#16a34a] hover:text-white focus-visible:outline-2 focus-visible:outline-[#4ade80] active:scale-95 sm:h-11 sm:w-11"
              >
                <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
                  <ArrowIcon direction="left" />
                </span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={hero.controls.nextLabel}
                className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#4ade80]/60 hover:bg-[#16a34a] hover:text-white focus-visible:outline-2 focus-visible:outline-[#4ade80] active:scale-95"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowIcon direction="right" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}