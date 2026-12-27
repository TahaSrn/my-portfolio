"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-line bg-[#0a1016]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr] items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 border border-accent/25 text-accent font-display font-bold text-sm">
                TA
              </span>
              <span className="font-semibold text-text tracking-tight">
                {t.name}
              </span>
            </div>
            <p className="text-muted leading-7 max-w-sm">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-text mb-4 tracking-wide">
              {t.nav[0].label}
            </p>
            <nav className="flex flex-col gap-3">
              {t.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted hover:text-accent transition-colors duration-200 text-sm w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold text-text mb-4 tracking-wide">
              {t.contact.pageLabel}
            </p>
            <div className="flex flex-col gap-3">
              {t.contact.info.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="text-muted hover:text-accent transition-colors duration-200 text-sm w-fit"
                  dir="ltr"
                >
                  {item.value}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-line my-8" />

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
