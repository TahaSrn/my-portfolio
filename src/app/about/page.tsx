"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

const skillColors: Record<string, string> = {
  js: "#F7DF1E",
  ts: "#5FA8FF",
  react: "#61DAFB",
  next: "#E5E7EB",
  html: "#F16529",
  css: "#33A9DC",
  tailwind: "#38BDF8",
  bootstrap: "#A78BFA",
  styled: "#DB7093",
  modules: "#7EE6C6",
  vanilla: "#F2C27F",
  git: "#F05032",
  figma: "#A259FF",
  responsive: "#7EE6C6",
};

function SkillIcon({ name }: { name: string }) {
  const common = "h-7 w-7";
  switch (name) {
    case "js":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" fillOpacity="0.18" stroke="#F7DF1E" strokeWidth="1.2" />
          <path d="M8.2 16.2c.3.5.7.9 1.4.9.7 0 1.1-.3 1.1-1.4V10h1.6v5.7c0 1.7-1 2.5-2.6 2.5-1.4 0-2.2-.7-2.7-1.6l1.2-.7Zm5.2-.2c.4.7 1 1.2 2 1.2.8 0 1.4-.4 1.4-1 0-.7-.6-1-1.5-1.4l-.5-.2c-1.5-.6-2.5-1.4-2.5-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.5 2.9 1.6l-1.2.8c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.8.8 2.8 1.5 2.8 3.3 0 1.8-1.4 2.8-3.3 2.8-1.9 0-3.1-.9-3.7-2l1.1-.7Z" fill="#F7DF1E" />
        </svg>
      );
    case "ts":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" fillOpacity="0.18" stroke="#5FA8FF" strokeWidth="1.2" />
          <path d="M7 10.2h5v1.4h-1.7V17H8.7v-5.4H7v-1.4Zm5.4 6.1.9-1.1c.5.5 1.1.8 1.8.8.6 0 .9-.2.9-.6 0-.4-.3-.5-1.2-.8-1.2-.4-2.1-.9-2.1-2.2 0-1.3 1-2.1 2.5-2.1 1.1 0 1.9.3 2.6 1l-.9 1.1c-.5-.4-1-.7-1.7-.7-.5 0-.8.2-.8.5 0 .4.3.5 1.3.9 1.3.5 2 .9 2 2.1 0 1.4-1.1 2.2-2.7 2.2-1.2 0-2.2-.4-2.9-1.1Z" fill="#7CB7FF" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.1" transform="rotate(120 12 12)" />
        </svg>
      );
    case "next":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <circle cx="12" cy="12" r="9" fill="#111827" stroke="#E5E7EB" strokeWidth="1.2" />
          <path d="M8 8v8" stroke="#E5E7EB" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M8 8l7.5 10.5" stroke="#E5E7EB" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M16 8v5" stroke="#E5E7EB" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M4 3h16l-1.5 16.5L12 21l-6.5-1.5L4 3Z" fill="#E34F26" fillOpacity="0.18" stroke="#F16529" strokeWidth="1.1" />
          <path d="M7.5 7h9l-.3 3H10l.2 2h5.8l-.4 4.2L12 17.5 8.4 16.2 8.2 14" stroke="#FF8A65" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M4 3h16l-1.5 16.5L12 21l-6.5-1.5L4 3Z" fill="#1572B6" fillOpacity="0.18" stroke="#33A9DC" strokeWidth="1.1" />
          <path d="M7.5 7h9l-.3 3H10l.2 2h5.8l-.4 4.2L12 17.5 8.4 16.2 8.2 14" stroke="#7DD3FC" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" fill="#38BDF8" />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#7952B3" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="1.2" />
          <path d="M9 7.5h4.2c1.8 0 3 .9 3 2.3 0 1-.6 1.8-1.6 2.1 1.3.2 2.1 1.1 2.1 2.3 0 1.7-1.3 2.8-3.4 2.8H9V7.5Zm1.7 1.4v2.5h2.2c1 0 1.6-.5 1.6-1.3 0-.8-.5-1.2-1.6-1.2h-2.2Zm0 3.9v2.8h2.4c1.2 0 1.8-.5 1.8-1.4 0-.9-.7-1.4-1.9-1.4h-2.3Z" fill="#C4B5FD" />
        </svg>
      );
    case "styled":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M7 7c1.5-2 4-2.5 6.2-1.2 1.2.7 1.8 1.7 1.8 2.8 0 1.9-1.5 2.8-3.2 3.6-1.4.7-2.3 1.2-2.3 2.3 0 .8.7 1.5 1.8 1.5 1.2 0 2.2-.5 3.2-1.6" stroke="#F472B6" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M5 10.5c.8-1 1.8-1.5 3-1.5M16 13.5c.9.2 1.8.8 2.5 1.8" stroke="#F9A8D4" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "modules":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="3" y="3" width="8" height="8" rx="2" fill="#7EE6C6" fillOpacity="0.18" stroke="#7EE6C6" strokeWidth="1.2" />
          <rect x="13" y="3" width="8" height="8" rx="2" fill="#7EE6C6" fillOpacity="0.08" stroke="#7EE6C6" strokeWidth="1.2" />
          <rect x="3" y="13" width="8" height="8" rx="2" fill="#7EE6C6" fillOpacity="0.08" stroke="#7EE6C6" strokeWidth="1.2" />
          <rect x="13" y="13" width="8" height="8" rx="2" fill="#7EE6C6" fillOpacity="0.18" stroke="#7EE6C6" strokeWidth="1.2" />
        </svg>
      );
    case "vanilla":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M12 3c2.5 2.2 5 5.7 5 9.2A5 5 0 0 1 7 12.2C7 8.7 9.5 5.2 12 3Z" fill="#F2C27F" fillOpacity="0.18" stroke="#F2C27F" strokeWidth="1.2" />
          <path d="M9 14c.4 1.6 1.6 2.7 3 2.7s2.6-1.1 3-2.7" stroke="#F6D6A8" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M4.5 12 12 4.5 19.5 12 12 19.5 4.5 12Z" fill="#F05032" fillOpacity="0.18" stroke="#F05032" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="1.2" fill="#F05032" />
          <circle cx="9.2" cy="9.2" r="1" fill="#F05032" />
          <circle cx="14.8" cy="14.8" r="1" fill="#F05032" />
          <path d="M10 10l1.2 1.2M12.8 12.8 14 14M10 10l0 2.8" stroke="#F05032" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" fillOpacity="0.8" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" fillOpacity="0.85" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" fillOpacity="0.85" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" fillOpacity="0.85" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" fillOpacity="0.85" />
        </svg>
      );
    case "responsive":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="3" y="5" width="13" height="10" rx="2" stroke="#7EE6C6" strokeWidth="1.3" />
          <rect x="15" y="9" width="6" height="10" rx="1.8" fill="#7EE6C6" fillOpacity="0.08" stroke="#7EE6C6" strokeWidth="1.3" />
          <path d="M8 18h3" stroke="#7EE6C6" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    default:
      return <span className="h-7 w-7 rounded-full bg-accent/20" />;
  }
}

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div>
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-line/60 overflow-hidden">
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
            <div data-reveal className="reveal space-y-6 pt-4 sm:pt-8 lg:pt-14">
              <p className="text-xl sm:text-2xl leading-10 text-text/90">{a.intro}</p>
              <p className="text-lg sm:text-xl leading-9 text-muted">{a.intro2}</p>
            </div>
            <div
              data-reveal
              className="reveal relative lg:-mt-24"
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            >
              <div className="relative mx-auto w-full max-w-[420px] aspect-[4/5]">
                <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-accent/10 via-transparent to-accent-2/10 blur-2xl" />
                <div className="absolute inset-0 rounded-[32px] border border-accent/20 rotate-[-3deg]" />
                <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-line-light/60 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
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

      <section className="relative py-20 sm:py-24">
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
                  <div className="h-px flex-1 bg-gradient-to-r from-accent/35 via-line to-transparent" />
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

      <section className="relative py-20 sm:py-24 border-y border-line/60 bg-bg-soft/30 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal className="reveal max-w-2xl mb-14">
            <p className="eyebrow">{a.timelineLabel}</p>
            <h2 className="section-title text-text">{a.timelineTitle}</h2>
          </div>
          <div className="relative">
            <div className="absolute top-0 bottom-0 start-6 md:start-1/2 w-px bg-gradient-to-b from-accent/50 via-line-light to-transparent" />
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
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0f1720] border border-accent/40 text-accent shadow-[0_0_0_6px_rgba(126,230,198,0.08),0_0_24px_rgba(126,230,198,0.18)]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <path d="M12 3v18" />
                        <path d="m7 8 5-5 5 5" />
                        <path d="M7 16h10" />
                      </svg>
                    </span>
                  </div>
                  <div className="md:w-1/2 ps-20 md:ps-0">
                    <div className="group relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#16212d] to-[#101820] p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-accent/25">
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
                      <div className="absolute -top-16 end-0 h-32 w-32 rounded-full bg-accent/[0.08] blur-2xl transition-transform duration-500 group-hover:scale-150" />
                      <div className="relative flex items-start justify-between gap-4 mb-5">
                        <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent/[0.08] px-4 py-1.5 text-sm font-semibold text-accent">
                          {item.year}
                        </span>
                        <span className="font-display text-4xl font-bold text-white/[0.06] leading-none">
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

      <section className="relative py-20 sm:py-24">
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
                <span className="font-display text-4xl font-bold text-accent/25 block mb-5">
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
