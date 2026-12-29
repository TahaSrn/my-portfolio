"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { SkillIcon } from "@/components/SkillIcon";
import { skillColors } from "@/lib/techColors";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div>
      <section className="relative pt-6 pb-12 sm:pt-14 sm:pb-20 border-b border-line/60 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p data-reveal className="reveal eyebrow">{a.pageLabel}</p>
          <h1
            data-reveal
            className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {a.title}
          </h1>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div data-reveal className="reveal space-y-6 sm:pt-8 lg:pt-14">
              <p className="text-xl sm:text-2xl leading-10 text-text/90">{a.intro}</p>
              <p className="text-lg sm:text-xl leading-9 text-muted">{a.intro2}</p>
            </div>
            <div
              data-reveal
              className="reveal relative lg:-mt-24"
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            >
              <div className="relative mx-auto w-full max-w-[420px] aspect-[4/5]">
                <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-accent-2/25 via-transparent to-accent-2/15 blur-2xl" />
                <div className="absolute inset-0 rounded-[32px] border border-accent-2/35 rotate-[-3deg]" />
                <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-accent-2/30 shadow-[0_24px_80px_rgba(0,0,0,0.45),0_0_50px_var(--gold-soft)]">
                  <Image
                    src="/d-taha.png"
                    alt={t.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-12">
            <p className="eyebrow">{a.skillsTitle}</p>
            <h2 className="section-title text-text">{a.skillsSubtitle}</h2>
          </div>
          <div className="space-y-10">
            {a.skillGroups.map((group, groupIndex) => (
              <div key={group.title} data-reveal className="reveal" style={{ "--reveal-delay": `${groupIndex * 100}ms` } as React.CSSProperties}>
                <div className="flex items-center gap-4 mb-5">
                  <h3 className="text-lg sm:text-xl font-semibold text-text whitespace-nowrap">{group.title}</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-accent-2/45 via-line to-transparent" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((skill, index) => {
                    const color = skillColors[skill.icon] || "#7EE6C6";
                    return (
                      <div
                        key={skill.name}
                        data-reveal
                        className="reveal group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] px-5 py-4 transition-all duration-300 hover:-translate-y-1"
                        style={
                          {
                            "--reveal-delay": `${(index % 6) * 60}ms`,
                            "--skill-color": color,
                          } as React.CSSProperties
                        }
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `color-mix(in srgb, ${color} 45%, transparent)`;
                          e.currentTarget.style.background = `color-mix(in srgb, ${color} 8%, transparent)`;
                          e.currentTarget.style.boxShadow = `0 12px 30px color-mix(in srgb, ${color} 10%, transparent)`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "";
                          e.currentTarget.style.background = "";
                          e.currentTarget.style.boxShadow = "";
                        }}
                      >
                        <div
                          className="absolute inset-y-0 start-0 w-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ background: `linear-gradient(180deg, ${color}, color-mix(in srgb, ${color} 20%, transparent))` }}
                        />
                        <div className="flex items-center gap-4">
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f1720] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                            <SkillIcon name={skill.icon} />
                          </span>
                          <span className="text-[15px] font-medium text-text/90 group-hover:text-text transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-20 lg:py-24 border-y border-line/60 bg-bg-soft/30 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">{a.timelineLabel}</p>
            <h2 className="section-title text-text">{a.timelineTitle}</h2>
          </div>
          <div className="relative">
            <div className="absolute top-0 bottom-0 start-6 md:start-1/2 w-px bg-gradient-to-b from-accent-2/60 via-accent-2/20 to-transparent" />
            <div className="space-y-8">
              {a.timeline.map((item, index) => (
                <div
                  key={item.year}
                  data-reveal
                  className={`reveal relative flex flex-col md:flex-row gap-6 md:gap-10 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                  style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute start-6 md:start-1/2 top-8 -translate-x-1/2 rtl:translate-x-1/2 z-10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0f1720] border border-accent-2/50 text-accent-2 shadow-[0_0_0_6px_var(--gold-soft),0_0_26px_var(--gold-glow)]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M12 3v18" />
                        <path d="m7 8 5-5 5 5" />
                        <path d="M7 16h10" />
                      </svg>
                    </span>
                  </div>
                  <div className="md:w-1/2 ps-20 md:ps-0">
                    <div className="group relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#16212d] to-[#101820] p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-accent-2/35">
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-2/60 to-transparent" />
                      <div className="absolute -top-16 end-0 h-32 w-32 rounded-full bg-accent-2/[0.12] blur-2xl transition-transform duration-500 group-hover:scale-150" />
                      <div className="relative flex items-start justify-between gap-4 mb-5">
                        <span className="inline-flex items-center rounded-full border border-accent-2/40 bg-accent-2/[0.1] px-4 py-1.5 text-sm font-semibold text-accent-2 shadow-[0_0_18px_var(--gold-soft)]">
                          {item.year}
                        </span>
                        <span className="font-display text-4xl font-bold text-accent-2/40 leading-none">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="relative text-xl font-semibold text-text mb-3">{item.title}</h3>
                      <p className="relative text-muted leading-8 text-[15px]">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">{a.valuesTitle}</p>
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
                <span className="gold-text font-display text-4xl font-bold block mb-5 opacity-80">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-text mb-3">{value.title}</h3>
                <p className="text-muted leading-7 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
