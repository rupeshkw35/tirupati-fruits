"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { GalleryContent } from "@/types/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function GallerySection({ gallery }: { gallery: GalleryContent }) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    gallery.allLabel
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(gallery.items.map((item) => item.category))
    );
    return [gallery.allLabel, ...unique];
  }, [gallery.items, gallery.allLabel]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === gallery.allLabel) {
      return gallery.items;
    }
    return gallery.items.filter((item) => item.category === selectedCategory);
  }, [gallery.items, gallery.allLabel, selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id={gallery.id}
      className="relative overflow-hidden bg-[#f8fdf9] py-24 lg:py-32"
      aria-labelledby={`${gallery.id}-heading`}
    >
      <style>{`
        @keyframes gallery-fade{from{opacity:0}to{opacity:1}}
        .gallery-fade{animation:gallery-fade .35s ease-out both}
        @media (prefers-reduced-motion:reduce){.gallery-fade{animation:none}}
      `}</style>

      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#16a34a]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#16a34a]/60 sm:w-12" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#16a34a]">
                {gallery.eyebrow}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#16a34a]/60 sm:w-12" />
            </div>
            <h2
              id={`${gallery.id}-heading`}
              className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              {gallery.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-slate-500 sm:text-lg">
              {gallery.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        {/* Category filter: quiet text tabs with an underline */}
        <RevealOnScroll delayMs={80}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-slate-200/80 pb-px">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`group relative cursor-pointer pb-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16a34a] ${
                    isSelected
                      ? "text-slate-900"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  {category}
                  <span
                    className={`absolute inset-x-0 -bottom-px h-0.5 origin-left rounded-full transition-transform duration-500 ease-out ${
                      isSelected
                        ? "scale-x-100 bg-[#16a34a]"
                        : "scale-x-0 bg-slate-300 group-hover:scale-x-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Grid: clean image, caption underneath */}
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <RevealOnScroll key={item.src} delayMs={(idx % 4) * 70}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16a34a]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-slate-900/[0.06] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-28px_rgba(6,78,59,0.45)]">
                  {item.type === "video" ? (
                    <>
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                      />
                      <span className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#16a34a] group-hover:bg-[#16a34a]">
                        <svg
                          className="ml-0.5 h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </>
                  ) : (
                    <>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                      />
                      <span
                        className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <svg
                          className="h-4.5 w-4.5"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 3h6v6" />
                          <path d="M9 21H3v-6" />
                          <path d="m21 3-7 7" />
                          <path d="m3 21 7-7" />
                        </svg>
                      </span>
                    </>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-slate-950/0 transition-colors duration-500 group-hover:bg-slate-950/25"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4 px-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16a34a]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 break-words text-base font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#15803d]">
                    {item.title}
                  </h3>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="gallery-fade fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-950 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
              <div key={activeItem.src} className="gallery-fade absolute inset-0">
                {activeItem.type === "video" ? (
                  <video
                    src={activeItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Image
                    src={activeItem.src}
                    alt={activeItem.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-contain"
                  />
                )}
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label={gallery.closeLabel}
                className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#16a34a] hover:bg-[#16a34a] focus-visible:outline-2 focus-visible:outline-[#4ade80] sm:right-4 sm:top-4"
              >
                <svg
                  className="h-4.5 w-4.5"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={gallery.prevLabel}
                    className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#16a34a] hover:bg-[#16a34a] focus-visible:outline-2 focus-visible:outline-[#4ade80] sm:left-4"
                  >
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
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={gallery.nextLabel}
                    className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#16a34a] hover:bg-[#16a34a] focus-visible:outline-2 focus-visible:outline-[#4ade80] sm:right-4"
                  >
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <div className="mt-5 flex items-end justify-between gap-4 px-1 text-white">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4ade80]">
                  {activeItem.category}
                </span>
                <h3 className="mt-1 break-words text-base font-bold tracking-tight sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums tracking-widest text-slate-400">
                {(lightboxIndex ?? 0) + 1}
                <span className="mx-1.5 text-slate-600">/</span>
                {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}