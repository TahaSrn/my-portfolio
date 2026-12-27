"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t, lang } = useLanguage();
  const h = t.home;

  return (
    <div>
      <section className="relative min-h-[calc(100vh-6rem)] flex items-center">
        <div className="mx-auto grid max-w-[1280px] w-full gap-12 px-5 sm:px-8 py-16 lg:py-24 lg:grid-cols-[1fr_1fr] items-center">
          <div className="relative z-10">
            <div
              data-reveal
              className="reveal inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-4 py-2 text-sm text-accent mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_6px_rgba(126,230,198,0.12)]" />
              {h.badge}
            </div>

            <p
              data-reveal
              className="reveal text-muted text-lg sm:text-xl mb-4 tracking-wide"
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            >
              {h.titleLine1}
            </p>

            <h1
              data-reveal
              className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6"
              style={{ "--reveal-delay": "150ms" } as React.CSSProperties}
            >
              <span className="text-accent">{h.titleHighlight}</span>
              <span className="text-text">{h.titleLine2}</span>
            </h1>

            <p
              data-reveal
              className="reveal text-muted text-base sm:text-lg leading-8 max-w-xl mb-10"
              style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
            >
              {h.description}
            </p>

            <div
              data-reveal
              className="reveal flex flex-wrap items-center gap-4"
              style={{ "--reveal-delay": "290ms" } as React.CSSProperties}
            >
              <Link href="/projects" className="btn-primary">
                {h.primaryCta}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={lang === "fa" ? "rotate-180" : ""}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link href="/about" className="btn-secondary">
                {h.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              data-reveal
              className="reveal relative w-full max-w-[560px] aspect-square"
              style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
            >
              <div className="absolute inset-0 rounded-[36px] border border-accent/25 rotate-[-4deg] scale-[0.97]" />
              <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-accent-2/15 blur-3xl" />
              <div className="relative h-full w-full overflow-hidden rounded-[36px] border border-line-light/60 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src="/f-taha.png"
                  alt={t.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">{h.servicesTitle}</p>
            <h2 className="section-title text-text mb-4">{h.servicesSubtitle}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {h.services.map((service, index) => (
              <div
                key={service.title}
                data-reveal
                className="reveal card-surface p-8"
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20 text-accent text-2xl">
                    {service.icon}
                  </span>
                  <span className="text-muted/40 font-display text-sm">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-text mb-3">
                  {service.title}
                </h3>
                <p className="text-muted leading-7 text-[15px]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 border-y border-line/60 bg-bg-soft/30">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            data-reveal
            className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
          >
            <div className="max-w-2xl">
              <p className="eyebrow">{h.featuredTitle}</p>
              <h2 className="section-title text-text">{h.featuredSubtitle}</h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-accent hover:text-[#a5f0d8] transition-colors font-medium shrink-0"
            >
              {h.viewAll}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={lang === "fa" ? "rotate-180" : ""}
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {h.featured.map((project, index) => (
              <div
                key={project.title}
                data-reveal
                className="reveal card-surface overflow-hidden group"
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <div className="relative h-52 bg-gradient-to-br from-[#1a2633] to-[#121a23] border-b border-line overflow-hidden">
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted">
                        {project.category}
                      </span>
                      <span className="text-accent/50 font-display text-sm">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-3/4 rounded-full bg-white/[0.07]" />
                      <div className="h-2 w-1/2 rounded-full bg-white/[0.05]" />
                      <div className="h-2 w-2/3 rounded-full bg-accent/10" />
                    </div>
                  </div>
                  <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                </div>
                <div className="p-7">
                  <h3 className="text-lg font-semibold text-text mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm leading-7 mb-5">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            data-reveal
            className="reveal relative overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-[#16212d] via-[#121a23] to-[#111a1a] p-10 sm:p-14 lg:p-16"
          >
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-accent-2/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="eyebrow">{t.contact.pageLabel}</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text leading-tight mb-5">
                {h.ctaTitle}
              </h2>
              <p className="text-muted text-lg leading-8 mb-8 max-w-xl">
                {h.ctaDescription}
              </p>
              <Link href="/contact" className="btn-primary">
                {h.ctaButton}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={lang === "fa" ? "rotate-180" : ""}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
