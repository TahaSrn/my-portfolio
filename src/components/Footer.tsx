"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

function SocialIcon({ label }: { label: string }) {
  if (label === "Telegram" || label === "تلگرام") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M22 2 11 13" />
        <path d="m22 2-7 20-4-9-9-4Z" />
      </svg>
    );
  }
  if (label === "GitHub" || label === "گیت‌هاب") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.223.682-.495 0-.245-.009-.892-.014-1.75-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.817 0 .274.18.594.688.494C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM6.814 20.452H3.861V9h2.953v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-line/70 bg-[#090e14] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <div className="absolute -top-24 end-[10%] h-56 w-56 rounded-full bg-accent/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr_0.9fr] items-start">
          <div>
            <Link href="/" className="inline-flex items-center mb-6">
              <Image
                src="/logo-taha.png"
                alt={t.name}
                width={72}
                height={69}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-muted leading-8 max-w-sm mb-7">{t.footer.tagline}</p>
            <div className="flex items-center gap-3">
              {t.footer.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:text-accent hover:bg-accent/[0.08]"
                >
                  <SocialIcon label={item.label} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">{t.nav[0].label}</p>
            <nav className="flex flex-col gap-3.5">
              {t.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted hover:text-accent transition-colors duration-200 text-[15px] w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="eyebrow mb-5">{t.contact.pageLabel}</p>
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${t.footer.phoneHref}`}
                className="group flex items-start gap-3 text-muted hover:text-text transition-colors duration-200"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-accent/80">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92Z" />
                  </svg>
                </span>
                <span className="pt-1.5 text-[15px]" dir="ltr">{t.footer.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-muted">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-accent/80">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="pt-1.5 text-[15px]">{t.footer.location}</span>
              </div>

              <a
                href="mailto:hello@tahaahmadi.com"
                className="flex items-start gap-3 text-muted hover:text-text transition-colors duration-200"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-accent/80">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </span>
                <span className="pt-1.5 text-[15px]" dir="ltr">hello@tahaahmadi.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="divider-line mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>{t.footer.madeWith}</p>
          <p>
            © 2026 {t.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
