"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div>
      <section className="relative py-16 sm:py-24 border-b border-line/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p data-reveal className="reveal eyebrow">{a.pageLabel}</p>
          <h1
            data-reveal
            className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-8"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {a.title}
          </h1>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div data-reveal className="reveal space-y-6">
              <p className="text-lg sm:text-xl leading-9 text-text/90">
                {a.intro}
              </p>
              <p className="text-base sm:text-lg leading-8 text-muted">
                {a.intro2}
              </p>
            </div>
            <div
              data-reveal
              className="reveal relative rounded-[28px] border border-line bg-gradient-to-br from-[#16212d] to-[#121a23] p-8 overflow-hidden"
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            >
              <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative flex flex-col items-center justify-center text-center py-6">
                <div className="h-28 w-28 rounded-full bg-gradient-to-br from-accent/25 to-accent-2/20 border border-accent/30 flex items-center justify-center float-slow mb-6">
                  <span className="font-display text-3xl font-bold text-accent">
                    TA
                  </span>
                </div>
                <p className="text-xl font-semibold text-text mb-1">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-12">
            <p className="eyebrow">
              {a.skillsTitle}
            </p>
            <h2 className="section-title text-text">{a.skillsSubtitle}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {a.skills.map((skill, index) => (
              <span
                key={skill}
                data-reveal
                className="reveal px-5 py-3 rounded-2xl border border-line bg-bg-soft text-text/90 font-display font-medium transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent"
                style={{ "--reveal-delay": `${(index % 5) * 60}ms` } as React.CSSProperties}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 border-y border-line/60 bg-bg-soft/30">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">
              {a.timelineTitle}
            </p>
            <h2 className="section-title text-text">{a.timelineTitle}</h2>
          </div>
          <div className="relative grid gap-6 md:grid-cols-3">
            <div className="hidden md:block absolute top-6 inset-x-10 h-px bg-gradient-to-r from-transparent via-line-light to-transparent" />
            {a.timeline.map((item, index) => (
              <div
                key={item.year}
                data-reveal
                className="reveal relative card-surface p-8"
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg border border-accent/40 text-accent font-display font-bold text-sm mb-6">
                  0{index + 1}
                </span>
                <p className="text-accent-2 font-display font-semibold mb-2">
                  {item.year}
                </p>
                <h3 className="text-lg font-semibold text-text mb-3">
                  {item.title}
                </h3>
                <p className="text-muted leading-7 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">
              {a.valuesTitle}
            </p>
            <h2 className="section-title text-text">{a.valuesTitle}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {a.values.map((value, index) => (
              <div
                key={value.title}
                data-reveal
                className="reveal card-surface p-8"
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <span className="font-display text-4xl font-bold text-accent/25 block mb-5">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-text mb-3">
                  {value.title}
                </h3>
                <p className="text-muted leading-7 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
