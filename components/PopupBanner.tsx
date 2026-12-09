"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { PopupBannerContent } from "@/types/content";

export function PopupBanner({ banner }: { banner: PopupBannerContent }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={banner.alt}
      onClick={() => setVisible(false)}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative inline-block overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15"
      >
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label={banner.closeLabel}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <Image
          src={banner.src}
          alt={banner.alt}
          width={1200}
          height={1200}
          priority
          className="block h-auto max-h-[85vh] w-auto max-w-[92vw] object-contain sm:max-w-2xl md:max-w-3xl"
        />
      </div>
    </div>
  );
}
