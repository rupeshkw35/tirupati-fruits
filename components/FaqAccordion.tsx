"use client";

import { useState } from "react";
import type { FaqContent } from "@/types/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function FaqSection({ faq }: { faq: FaqContent }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id={faq.id}
      className="bg-[#f8fdf9] py-20 lg:py-28"
      aria-labelledby={faq.id}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-100/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#16a34a]">
              {faq.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {faq.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              {faq.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <RevealOnScroll key={item.question} delayMs={idx * 50}>
                <div className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-2xs transition-colors hover:border-[#16a34a]/30">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-bold text-slate-900">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#16a34a] transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#16a34a] text-white" : ""
                      }`}
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.25}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
