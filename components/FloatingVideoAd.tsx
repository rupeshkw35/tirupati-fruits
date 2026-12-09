"use client";

import { useEffect, useRef, useState } from "react";
import type { FloatingVideoAdContent } from "@/types/content";

export function FloatingVideoAd({ ad }: { ad: FloatingVideoAdContent }) {
  const [visible, setVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!visible || !video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [visible]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={ad.ariaLabel}
      className="fixed bottom-20 right-2.5 z-50 flex justify-end sm:bottom-6 sm:right-6"
    >
      <div className="group relative inline-block overflow-hidden rounded-2xl shadow-2xl">
        {/* Top-Right Close Icon */}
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

        {/* Bottom-Right Volume Icon (shown on hover) */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? ad.unmuteLabel : ad.muteLabel}
          className="absolute bottom-2.5 right-2.5 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-xs transition-all duration-200 hover:bg-black/85 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white sm:opacity-0 sm:group-hover:opacity-100"
        >
          {isMuted ? (
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <line x1="22" x2="16" y1="9" y2="15" />
              <line x1="16" x2="22" y1="9" y2="15" />
            </svg>
          ) : (
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>

        <video
          ref={videoRef}
          src={ad.src}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          className="block h-auto max-h-[34vh] w-auto max-w-[9.5rem] sm:max-h-[48vh] sm:max-w-[14rem] md:max-w-[16rem]"
        />
      </div>
    </aside>
  );
}
