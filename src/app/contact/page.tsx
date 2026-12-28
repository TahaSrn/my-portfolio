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
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            data-reveal
            className="reveal grid items-start gap-4 lg:grid-cols-[1.3fr_0.7fr]"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <div className="card-surface contact-card p-8 sm:p-10">
              {sent ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-2/15 border border-accent-2/40 text-accent-2 text-2xl mb-6 shadow-[0_0_0_6px_var(--gold-soft),0_0_28px_var(--gold-glow)]">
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

            <div className="relative overflow-hidden rounded-[24px] border border-accent-2/35 bg-gradient-to-br from-accent-2/[0.12] via-[#16222d] to-bg-soft p-6 sm:p-7 shadow-[0_0_44px_var(--gold-soft)]">
              <div className="pointer-events-none absolute -bottom-12 -end-12 h-48 w-48 rounded-full bg-accent-2/15 blur-2xl" />
              <div className="pointer-events-none absolute -top-12 -start-12 h-36 w-36 rounded-full bg-accent/[0.08] blur-2xl" />
              <span className="relative inline-flex items-center gap-2 text-accent-2 text-sm font-semibold mb-4">
                <span className="h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_0_6px_var(--gold-soft)]" />
                {c.noteTitle}
              </span>
              <p className="relative text-muted leading-7 text-sm">{c.note}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
