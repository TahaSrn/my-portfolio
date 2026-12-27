"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="relative pt-10 pb-8 sm:pt-14 sm:pb-10 border-b border-line/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p data-reveal className="reveal eyebrow">{c.pageLabel}</p>
          <h1
            data-reveal
            className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-4"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {c.title}
          </h1>
          <p
            data-reveal
            className="reveal text-muted text-base sm:text-lg leading-8 max-w-2xl"
            style={{ "--reveal-delay": "150ms" } as React.CSSProperties}
          >
            {c.subtitle}
          </p>
        </div>
      </section>

      <section className="relative pt-6 pb-16 sm:pt-8 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div data-reveal className="reveal card-surface contact-card p-8 sm:p-10">
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center py-16">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 border border-accent/30 text-accent text-2xl mb-6">
                  ✓
                </span>
                <h2 className="text-2xl font-semibold text-text mb-3">
                  {c.form.send}
                </h2>
                <p className="text-muted max-w-sm leading-7">{c.note}</p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-secondary mt-8"
                >
                  {c.form.send}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-text mb-2.5"
                    >
                      {c.form.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder={c.form.namePlaceholder}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-text mb-2.5"
                    >
                      {c.form.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      dir="ltr"
                      placeholder={c.form.emailPlaceholder}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-text mb-2.5"
                  >
                    {c.form.message}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    placeholder={c.form.messagePlaceholder}
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-fit">
                  {c.form.send}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div
              data-reveal
              className="reveal card-surface contact-card p-8"
              style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            >
              <p className="eyebrow mb-6">{c.infoTitle}</p>
              <div className="flex flex-col gap-4">
                {c.info.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex flex-col gap-1 p-4 rounded-2xl bg-white/[0.03] border border-line hover:border-accent/40 transition-colors duration-200"
                  >
                    <span className="text-xs text-muted">{item.label}</span>
                    <span className="text-text font-medium" dir="ltr">
                      {item.value}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div
              data-reveal
              className="reveal relative overflow-hidden rounded-[24px] border border-accent/25 bg-gradient-to-br from-accent/[0.09] to-bg-soft p-8"
              style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
            >
              <div className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-accent/10 blur-2xl" />
              <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold mb-4">
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_6px_rgba(126,230,198,0.12)]" />
                {c.noteTitle}
              </span>
              <p className="text-muted leading-7 text-sm relative">{c.note}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
