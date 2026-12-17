"use client";

import Image from "next/image";
import { useState, useTransition, type FormEvent } from "react";
import { sendQuoteRequest, type QuoteResult } from "@/app/send-quote-request";
import type {
  CatalogContent,
  CatalogItem,
  InquiryContent,
  StockStatus,
} from "@/types/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

function getStatusBadgeClasses(status: StockStatus): string {
  switch (status) {
    case "in_stock":
      return "bg-emerald-50 text-[#15803d] border-emerald-200";
    case "limited":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "seasonal":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "out_of_stock":
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

function getStatusDotClasses(status: StockStatus): string {
  switch (status) {
    case "in_stock":
      return "bg-[#16a34a]";
    case "limited":
      return "bg-amber-500";
    case "seasonal":
      return "bg-sky-500";
    case "out_of_stock":
      return "bg-rose-500";
  }
}

interface CatalogSectionProps {
  catalog: CatalogContent;
  onSelectFruit: (fruitName: string) => void;
}


export function CatalogSection({ catalog, onSelectFruit }: CatalogSectionProps) {
  return (
    <section
      id={catalog.id}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      {/* Faint brand glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16a34a]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#16a34a]/60 sm:w-12" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#16a34a]">
                {catalog.eyebrow}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#16a34a]/60 sm:w-12" />
            </div>
            <h2 className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              {catalog.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-slate-500 sm:text-lg">
              {catalog.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {catalog.items.map((item: CatalogItem, idx: number) => {
            const isOutOfStock = item.status === "out_of_stock";
            return (
              <RevealOnScroll key={item.name} delayMs={(idx % 4) * 70}>
                <article className="group flex h-full flex-col rounded-3xl bg-white p-3 ring-1 ring-slate-900/[0.06] transition-all duration-500 hover:-translate-y-1.5 hover:ring-[#16a34a]/30 hover:shadow-[0_28px_60px_-28px_rgba(6,78,59,0.35)]">
                  {/* Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-slate-50">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                        isOutOfStock
                          ? "opacity-60 grayscale-[40%]"
                          : "group-hover:scale-[1.06]"
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/15 to-transparent"
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${getStatusBadgeClasses(
                        item.status
                      )}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${getStatusDotClasses(
                          item.status
                        )}`}
                      />
                      {item.statusLabel}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <h3 className="break-words text-lg font-bold tracking-tight text-slate-900">
                      {item.name}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-[#16a34a]/70"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                      {item.variety}
                    </p>

                    <div className="flex-1" />

                    {/* Hairline that grows across the card on hover */}
                    <div
                      className="mt-6 h-px w-full bg-slate-100"
                      aria-hidden="true"
                    >
                      <span
                        className={`block h-px bg-[#16a34a] transition-all duration-700 ease-out ${
                          isOutOfStock ? "w-0" : "w-8 group-hover:w-full"
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() =>
                        onSelectFruit(`${item.name} (${item.variety})`)
                      }
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16a34a] ${
                        isOutOfStock
                          ? "cursor-not-allowed border border-slate-200 bg-slate-50 text-slate-400"
                          : "cursor-pointer bg-emerald-50 text-[#15803d] group-hover:bg-[#16a34a] group-hover:text-white group-hover:shadow-[0_12px_28px_-10px_rgba(22,163,74,0.7)] active:scale-[0.98]"
                      }`}
                    >
                      {isOutOfStock ? (
                        <span>{item.unavailableLabel}</span>
                      ) : (
                        <>
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                          <span>{item.ctaLabel}</span>
                          <svg
                            className="h-4 w-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100"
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
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface InquirySectionProps {
  inquiry: InquiryContent;
  fruitOptions: string[];
  selectedFruit: string;
  onFruitChange: (value: string) => void;
}

export function InquirySection({
  inquiry,
  fruitOptions,
  selectedFruit,
  onFruitChange,
}: InquirySectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [isSending, startTransition] = useTransition();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    startTransition(async () => {
      try {
        const status = await sendQuoteRequest({
          name,
          phone,
          email,
          fruit: selectedFruit,
          quantity,
          message,
        });
        setResult(status);
      } catch {
        setResult("failed");
      }
    });
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setQuantity("");
    setMessage("");
    onFruitChange("");
    setResult(null);
  };

  return (
    <section
      id={inquiry.id}
      className="bg-gradient-to-b from-[#f8fdf9] to-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#16a34a]">
              {inquiry.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {inquiry.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              {inquiry.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={100}>
          <div className="mt-10 rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-xl shadow-emerald-900/5 sm:p-10">
            {result === "sent" ? (
              <div role="status" className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[#16a34a]">
                  <svg
                    className="h-7 w-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {inquiry.form.successTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                  {inquiry.form.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center rounded-xl border border-[#16a34a] bg-white px-6 py-3 text-sm font-semibold text-[#16a34a] transition-colors hover:bg-emerald-50"
                >
                  {inquiry.form.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={isSending} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {inquiry.form.nameLabel}
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      disabled={isSending}
                      maxLength={120}
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={inquiry.form.namePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {inquiry.form.phoneLabel}
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      disabled={isSending}
                      maxLength={30}
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={inquiry.form.phonePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {inquiry.form.emailLabel}
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      disabled={isSending}
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={inquiry.form.emailPlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-fruit"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {inquiry.form.fruitLabel}
                    </label>
                    <select
                      id="inq-fruit"
                      disabled={isSending}
                      value={selectedFruit}
                      onChange={(e) => onFruitChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                    >
                      <option value="">{inquiry.form.fruitPlaceholder}</option>
                      {fruitOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-quantity"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    {inquiry.form.quantityLabel}
                  </label>
                  <input
                    id="inq-quantity"
                    type="text"
                    disabled={isSending}
                    maxLength={120}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={inquiry.form.quantityPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    {inquiry.form.messageLabel}
                  </label>
                  <textarea
                    id="inq-message"
                    rows={3}
                    disabled={isSending}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={inquiry.form.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#16a34a] focus:bg-white focus:ring-2 focus:ring-[#16a34a]/15"
                  />
                </div>

                {!isSending && result && (
                  <p role="alert" className="text-sm font-medium text-rose-700">
                    {result === "invalid"
                      ? inquiry.form.validationMessage
                      : inquiry.form.errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-6 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803d] hover:shadow-lg disabled:cursor-wait disabled:opacity-70"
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
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                  <span>{isSending ? inquiry.form.sendingLabel : inquiry.form.submitLabel}</span>
                </button>
              </form>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function CatalogToInquiryFlow({
  catalog,
  inquiry,
  middleSections,
}: {
  catalog: CatalogContent;
  inquiry: InquiryContent;
  middleSections: React.ReactNode;
}) {
  const [selectedFruit, setSelectedFruit] = useState("");

  const fruitOptions = catalog.items.map(
    (item) => `${item.name} (${item.variety})`
  );

  const handleSelectFruit = (fruitName: string) => {
    setSelectedFruit(fruitName);
    const el = document.getElementById(inquiry.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <CatalogSection catalog={catalog} onSelectFruit={handleSelectFruit} />
      {middleSections}
      <InquirySection
        inquiry={inquiry}
        fruitOptions={fruitOptions}
        selectedFruit={selectedFruit}
        onFruitChange={setSelectedFruit}
      />
    </>
  );
}
