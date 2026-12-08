"use client";

import { useEffect, useRef, useState } from "react";
import type { FloatingVideoAdContent } from "@/types/content";

export function FloatingVideoAd({ ad }: { ad: FloatingVideoAdContent }) {
  const [visible, setVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!visible || !video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [visible]);

  if (!visible) return null;

  return (
    <aside
      aria-label={ad.ariaLabel}
      className="fixed bottom-20 right-3 z-50 flex justify-end sm:bottom-6 sm:right-6"
    >
      <div className="relative inline-block overflow-hidden rounded-2xl shadow-2xl">
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label={ad.closeLabel}
          className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg
            className="h-3.5 w-3.5"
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

        <video
          ref={videoRef}
          src={ad.src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="block h-auto max-h-[42vh] w-auto max-w-[11rem] sm:max-h-[48vh] sm:max-w-[14rem] md:max-w-[16rem]"
        />
      </div>
    </aside>
  );
}
