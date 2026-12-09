import Image from "next/image";
import type {
  AboutContent,
  CitiesContent,
  ContactContent,
  ContactInfoCard,
  FloatingActionsContent,
  FooterContent,
  NetworkSectionContent,
  PartnersSectionContent,
  ServiceItem,
  ServicesContent,
  WhyChooseContent,
  WhyChooseItem,
} from "@/types/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

function WhyIcon({ icon }: { icon: WhyChooseItem["icon"] }) {
  switch (icon) {
    case "leaf":
      return (
        <svg
          className="h-6 w-6"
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
      );
    case "shield":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "truck":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      );
    case "headset":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
        </svg>
      );
  }
}

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "store":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
        </svg>
      );
    case "utensils":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case "cart":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      );
    case "sparkles":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
      );
  }
}

function ContactIcon({ icon }: { icon: ContactInfoCard["icon"] }) {
  switch (icon) {
    case "map":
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
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "phone":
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
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "mail":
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
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "clock":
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
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
}


export function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section
      id={about.id}
      className="relative overflow-hidden bg-[#f8fdf9] py-24 lg:py-32"
      aria-labelledby="about-heading"
    >
      {/* Soft brand glow, barely there */}
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-[#16a34a]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-24 lg:px-8">
        {/* Visual */}
        <RevealOnScroll>
          <div className="relative min-w-0 pb-8 lg:pr-6">
            {/* Offset hairline frame */}
            <div
              className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[2rem] border border-[#16a34a]/25 sm:-translate-x-5 sm:translate-y-5"
              aria-hidden="true"
            />

            <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white p-10 shadow-[0_30px_80px_-30px_rgba(6,78,59,0.25)]">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain  transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            {/* Legacy card */}
            <div className="absolute -bottom-2 right-3 flex items-center gap-4 rounded-2xl border border-white/70 bg-white/85 px-6 py-4 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.35)] backdrop-blur-md sm:-right-2">
              <span className="text-4xl font-extrabold leading-none tracking-tight text-[#16a34a]">
                {about.legacyNumber}
              </span>
              <span className="h-8 w-px bg-slate-200" />
              <span className="max-w-[7rem] text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-slate-500">
                {about.legacyLabel}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Content */}
        <RevealOnScroll delayMs={120}>
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#16a34a]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#16a34a]">
                {about.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              {about.title}
            </h2>

            <p className="mt-7 border-l-2 border-[#16a34a] pl-5 text-base font-medium italic leading-relaxed text-slate-700 sm:text-lg">
              {about.quote}
            </p>

            <p className="mt-6 text-base leading-[1.8] text-slate-600">
              {about.description}
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {about.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border-b border-slate-200/80 py-4 text-sm font-medium text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#16a34a]/40 text-[#16a34a]">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}


export function NetworkSection({
  network,
}: {
  network: NetworkSectionContent;
}) {
  return (
    <section className="relative overflow-hidden border-y border-emerald-900/10 bg-white py-20 sm:py-24">
      {/* Faint brand glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-48 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16a34a]/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <span
            className="mx-auto mb-6 block h-px w-12 bg-gradient-to-r from-transparent via-[#16a34a] to-transparent"
            aria-hidden="true"
          />
          <h2 className="mx-auto max-w-3xl text-balance break-words text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {network.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-slate-500 sm:text-base">
            {network.subtitle}
          </p>

          <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {network.countries.map((country) => (
              <li
                key={country}
                className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#16a34a]/50 hover:bg-[#f8fdf9] hover:text-[#15803d] hover:shadow-[0_12px_30px_-12px_rgba(22,163,74,0.35)]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-[#16a34a]/30 transition-transform duration-300 group-hover:scale-[2.2]" />
                  <span className="relative h-2 w-2 rounded-full bg-[#16a34a]" />
                </span>
                {country}
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function PartnersSection({
  partners,
}: {
  partners: PartnersSectionContent;
}) {
  return (
    <section className="bg-[#f8fdf9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#16a34a]/50 sm:w-20" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#16a34a]">
              {partners.title}
            </p>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#16a34a]/50 sm:w-20" />
          </div>

          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:gap-4">
            {partners.partners.map((partner) => (
              <li
                key={partner}
                className="rounded-2xl border border-slate-200/80 bg-white/70 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-slate-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#16a34a]/40 hover:bg-white hover:text-[#16a34a] hover:shadow-[0_14px_34px_-14px_rgba(22,163,74,0.4)]"
              >
                {partner}
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function WhyChooseSection({
  whyChoose,
}: {
  whyChoose: WhyChooseContent;
}) {
  return (
    <section
      id={whyChoose.id}
      className="relative overflow-hidden bg-[#f8fdf9] py-24 lg:py-32"
      aria-labelledby={`${whyChoose.id}-heading`}
    >
      {/* Faint brand glow */}
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[460px] w-[460px] rounded-full bg-[#16a34a]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#16a34a]/60 sm:w-12" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#16a34a]">
                {whyChoose.eyebrow}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#16a34a]/60 sm:w-12" />
            </div>
            <h2
              id={`${whyChoose.id}-heading`}
              className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              {whyChoose.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-slate-500 sm:text-lg">
              {whyChoose.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.items.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 80}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-900/[0.06] transition-all duration-500 hover:-translate-y-1.5 hover:ring-[#16a34a]/30 hover:shadow-[0_28px_60px_-28px_rgba(6,78,59,0.35)] sm:p-8">
                {/* Soft corner glow on hover */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#16a34a]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#16a34a]/20 bg-emerald-50 text-[#16a34a] transition-all duration-500 group-hover:border-[#16a34a] group-hover:bg-[#16a34a] group-hover:text-white group-hover:shadow-[0_12px_28px_-10px_rgba(22,163,74,0.7)]">
                  <WhyIcon icon={item.icon} />
                </div>

                <h3 className="relative mt-6 break-words text-lg font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="relative mt-3 text-sm leading-[1.75] text-slate-500">
                  {item.description}
                </p>

                {/* Hairline that grows on hover */}
                <span
                  className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#16a34a] to-transparent transition-all duration-700 ease-out group-hover:w-full"
                  aria-hidden="true"
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ services }: { services: ServicesContent }) {
  return (
    <section
      id={services.id}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
      aria-labelledby={`${services.id}-heading`}
    >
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
                {services.eyebrow}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#16a34a]/60 sm:w-12" />
            </div>
            <h2
              id={`${services.id}-heading`}
              className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              {services.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-slate-500 sm:text-lg">
              {services.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((service, idx) => (
            <RevealOnScroll key={service.title} delayMs={idx * 80}>
              <div className="group flex h-full flex-col rounded-3xl bg-[#f9fbf9] p-7 ring-1 ring-slate-900/[0.05] transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:ring-[#16a34a]/30 hover:shadow-[0_28px_60px_-28px_rgba(6,78,59,0.35)] sm:p-8">
                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-[#22c55e] to-[#15803d] text-white shadow-[0_12px_28px_-10px_rgba(22,163,74,0.6)] ring-1 ring-white/30 transition-transform duration-500 group-hover:scale-105">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="mt-6 break-words text-lg font-bold tracking-tight text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-slate-500">
                  {service.description}
                </p>

                <div className="flex-1" />

                <ul className="mt-6 space-y-3 border-t border-slate-200/70 pt-5">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs font-medium text-slate-600"
                    >
                      <span className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#16a34a]/40 text-[#16a34a]">
                        <svg
                          className="h-2.5 w-2.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span className="break-words">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CitiesSection({ cities }: { cities: CitiesContent }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#16a34a] via-[#15a049] to-[#15803d] py-16 text-white sm:py-20">
      {/* Light and depth */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-emerald-950/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/50 sm:w-20" />
            <h2 className="text-balance break-words text-sm font-semibold uppercase tracking-[0.24em] text-white sm:text-base">
              {cities.title}
            </h2>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/50 sm:w-20" />
          </div>

          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {cities.cities.map((city) => (
              <li
                key={city}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white hover:text-[#15803d] hover:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.35)]"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-emerald-100 transition-colors duration-300 group-hover:text-[#16a34a]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {city}
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function ContactSection({ contact }: { contact: ContactContent }) {
  return (
    <section
      id={contact.id}
      className="bg-white py-24 lg:py-32"
      aria-labelledby={`${contact.id}-heading`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#16a34a]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#16a34a]">
                  {contact.eyebrow}
                </span>
              </div>
              <h2
                id={`${contact.id}-heading`}
                className="mt-5 text-balance break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
              >
                {contact.title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-500 lg:justify-self-end">
              {contact.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        {/* One continuous panel, divided by hairlines */}
        <RevealOnScroll delayMs={100}>
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-slate-200/70 ring-1 ring-slate-900/[0.07] sm:grid-cols-3">
            {contact.cards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                className="group relative flex h-full flex-col bg-white p-7 transition-colors duration-300 hover:bg-[#f8fdf9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#16a34a] sm:p-8"
              >
                <span
                  className="absolute right-6 top-6 text-slate-300 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-[#16a34a] group-hover:opacity-100 -translate-x-1"
                  aria-hidden="true"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>

                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#16a34a]/20 bg-emerald-50 text-[#16a34a] transition-colors duration-300 group-hover:border-[#16a34a] group-hover:bg-[#16a34a] group-hover:text-white">
                  <ContactIcon icon={card.icon} />
                </div>

                <div className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {card.label}
                </div>
                <div className="mt-2 break-words text-[15px] font-semibold leading-relaxed text-slate-900">
                  {card.value}
                </div>
              </a>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={160}>
          <div className="relative mt-6 flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-slate-900 px-7 py-9 text-white sm:flex-row sm:items-center sm:px-12 sm:py-10">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_140%_at_0%_0%,rgba(22,163,74,0.22),transparent_70%)]"
              aria-hidden="true"
            />
            <span
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#16a34a]/70 via-white/10 to-transparent"
              aria-hidden="true"
            />

            <div className="relative max-w-xl">
              <h3 className="text-balance text-xl font-bold tracking-tight sm:text-2xl">
                {contact.banner.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                {contact.banner.subtitle}
              </p>
            </div>

            <a
              href={contact.banner.ctaHref}
              className="group relative inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#16a34a] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(22,163,74,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#22c55e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80]"
            >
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
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{contact.banner.ctaLabel}</span>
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
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function FloatingBottomBar({
  actions,
}: {
  actions: FloatingActionsContent;
}) {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 sm:bottom-6">
      <div className="flex max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full bg-white/90 p-1 shadow-[0_18px_50px_-14px_rgba(2,6,23,0.4)] ring-1 ring-slate-900/10 backdrop-blur-xl sm:p-1.5">
        <a
          href={actions.quote.href}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors duration-200 hover:bg-slate-900/[0.06] focus-visible:outline-2 focus-visible:outline-[#16a34a] sm:px-6 sm:py-2.5 sm:text-sm"
        >
          {actions.quote.label}
        </a>

        <a
          href={actions.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(22,163,74,0.8)] transition-all duration-200 hover:bg-[#15803d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16a34a] active:scale-[0.97] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
        >
          <svg
            className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span>{actions.whatsapp.label}</span>
        </a>
      </div>
    </div>
  );
}

export function FooterSection({ footer }: { footer: FooterContent }) {
  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column (Big Logo Only) */}
          <div>
            <div className="inline-block rounded-2xl  p-2 shadow-sm">
              <Image
                src={footer.logo.src}
                alt={footer.logo.alt}
                width={180}
                height={100}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-[#4ade80]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footer.servicesLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-[#4ade80]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={footer.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-[#4ade80]"
                >
                  {footer.phone}
                </a>
                {footer.secondaryPhone && footer.secondaryPhoneHref && (
                  <>
                    <span className="text-slate-600">/</span>
                    <a
                      href={footer.secondaryPhoneHref}
                      className="font-semibold text-white transition-colors hover:text-[#4ade80]"
                    >
                      {footer.secondaryPhone}
                    </a>
                  </>
                )}
              </li>
              <li>
                <a
                  href={footer.emailHref}
                  className="break-all transition-colors hover:text-[#4ade80]"
                >
                  {footer.email}
                </a>
              </li>
              {footer.registrations && footer.registrations.length > 0 && (
                <li className="space-y-1.5 border-t border-slate-800 pt-3 text-xs">
                  {footer.registrations.map((reg) => (
                    <div key={reg.value} className="text-slate-400">
                      <span className="text-slate-500">{reg.label}: </span>
                      <span className="font-mono font-semibold text-slate-200">
                        {reg.value}
                      </span>
                    </div>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-3">
            <span>{footer.bottomLeft}</span>
            <span>•</span>
            <span>{footer.bottomRight}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
