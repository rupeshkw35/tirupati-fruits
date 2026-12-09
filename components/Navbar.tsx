"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeaderContent } from "@/types/content";

interface NavbarProps {
  header: HeaderContent;
}

export function Navbar({ header }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    header.navLinks[0]?.href ?? "#home"
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const sectionIds = header.navLinks
        .map((link) => link.href)
        .filter((href) => href.startsWith("#"))
        .map((href) => href.slice(1));

      let current = sectionIds[0] ? `#${sectionIds[0]}` : "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = `#${id}`;
        }
      }
      if (current) {
        setActiveHref(current);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [header.navLinks]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-emerald-900/10 bg-white/95 shadow-[0_4px_24px_-6px_rgba(22,163,74,0.12)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        {/* Brand Logo Only */}
        <a
          href={header.brand.href}
          onClick={() => handleLinkClick(header.brand.href)}
          aria-label={header.brand.name}
          className="group flex items-center focus:outline-none"
        >
          <Image
            src={header.brand.logo.src}
            alt={header.brand.logo.alt}
            width={160}
            height={88}
            priority
            className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "h-11 sm:h-16" : "h-14 sm:h-[82px]"
            }`}
          />
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav
          aria-label={header.brand.name}
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {header.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative py-1 text-[15px] font-medium transition-colors duration-200 ${
                  scrolled
                    ? isActive
                      ? "text-[#15803d]"
                      : "text-[#16a34a] hover:text-[#15803d]"
                    : isActive
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded-full transition-transform duration-300 ${
                    scrolled ? "bg-[#16a34a]" : "bg-[#4ade80]"
                  } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right CTA Pill Button (Desktop) */}
        <div className="hidden items-center md:flex">
          <a
            href={header.actions.callNow.href}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 ${
              scrolled
                ? "border-[#16a34a]/45 bg-white text-[#16a34a] hover:border-[#16a34a] hover:bg-emerald-50/70"
                : "border-white/50 bg-white/10 text-white backdrop-blur-xs hover:border-white hover:bg-white/20"
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0"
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
            <span>{header.actions.callNow.label}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen
              ? header.mobileMenu.closeLabel
              : header.mobileMenu.openLabel
          }
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 md:hidden ${
            scrolled
              ? "border-[#16a34a]/30 bg-white text-[#16a34a] hover:bg-emerald-50"
              : "border-white/40 bg-white/10 text-white backdrop-blur-xs hover:bg-white/20"
          }`}
        >
          {mobileOpen ? (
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
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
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
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Collapsible Mobile Drawer */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 border-t border-emerald-900/10"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-md">
          <nav className="flex flex-col gap-1">
            {header.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-50 text-[#15803d]"
                      : "text-[#16a34a] hover:bg-emerald-50/60"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex">
            <a
              href={header.actions.callNow.href}
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#16a34a]/50 bg-white px-5 py-2.5 text-sm font-semibold text-[#16a34a] transition-colors hover:bg-emerald-50"
            >
              <svg
                className="h-4 w-4 shrink-0"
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
              <span>{header.actions.callNow.label}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
