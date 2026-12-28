"use client";

import Image from "next/image";
import type { Lang } from "@/lib/content";
import { SkillIcon } from "@/components/SkillIcon";
import { getSkillIconKey, getTagColor } from "@/lib/techColors";

type ProjectItem = {
  title: string;
  description: string;
  tags: readonly string[];
  image?: string;
  href?: string;
  repo?: string;
};

export function ProjectCard({
  project,
  index,
  lang,
}: {
  project: ProjectItem;
  index: number;
  lang: Lang;
}) {
  const actionBase =
    "flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-muted transition-all duration-300 hover:scale-[1.28]";
  const siteClasses = `${actionBase} hover:border-accent-2/55 hover:text-accent-2 hover:bg-accent-2/[0.12] hover:shadow-[0_0_20px_var(--gold-glow)]`;
  const repoClasses = `${actionBase} hover:border-accent-2/45 hover:text-accent-2 hover:bg-accent-2/[0.1] hover:shadow-[0_0_20px_var(--gold-glow)]`;

  const globeIcon = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18" />
      <path d="M12 3a14.5 14.5 0 0 0 0 18" />
    </svg>
  );

  const githubIcon = (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.223.682-.495 0-.245-.009-.892-.014-1.75-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.203 2.456.1 2.716.64.718 1.026 1.634 1.026 2.754 0 3.94-2.34 4.807-4.57 5.062.36.31.68.93.68 1.874 0 1.353-.012 2.446-.012 2.778 0 .274.18.594.688.493A10.26 10.26 0 0 0 22 12.253C22 6.59 17.523 2 12 2Z" />
    </svg>
  );

  return (
    <div
      data-reveal
      className="reveal card-surface overflow-hidden group"
      style={{ "--reveal-delay": `${(index % 3) * 110}ms` } as React.CSSProperties}
    >
      <div className="relative h-40 sm:h-60 overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-[#1b2a38] via-[#14202b] to-[#101820]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 30vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
          />
        ) : (
          <>
            <div className="absolute -top-10 -end-10 h-40 w-40 rounded-full bg-accent-2/[0.2] blur-3xl transition-transform duration-700 group-hover:scale-150" />
            <div className="absolute -bottom-12 start-6 h-36 w-36 rounded-full bg-accent/[0.14] blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="absolute top-6 end-6 font-display text-5xl font-bold text-accent-2/15 leading-none pointer-events-none">
              0{index + 1}
            </div>
            <div className="absolute inset-0 p-3 sm:p-6 flex items-end">
              <div className="relative w-full rounded-xl sm:rounded-2xl border border-accent-2/[0.15] bg-[#0d151d]/70 backdrop-blur-md p-2.5 sm:p-4 shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:-translate-y-1">
                <div className="flex items-center gap-1 sm:gap-1.5 mb-2 sm:mb-4">
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#ff6b6b]/70" />
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent-2/80" />
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent/70" />
                  <span className="ms-2 sm:ms-3 h-1.5 w-8 sm:w-20 rounded-full bg-white/[0.08]" />
                </div>
                <div className="space-y-1.5 sm:space-y-2.5">
                  <div className="h-1.5 sm:h-2 w-4/5 rounded-full bg-white/[0.1]" />
                  <div className="h-1.5 sm:h-2 w-2/3 rounded-full bg-white/[0.06]" />
                  <div className="flex gap-1.5 sm:gap-2 pt-1">
                    <div className="h-4 w-8 sm:h-6 sm:w-16 rounded-md sm:rounded-lg bg-accent-2/[0.16] border border-accent-2/30" />
                    <div className="h-4 w-6 sm:h-6 sm:w-12 rounded-md sm:rounded-lg bg-white/[0.05]" />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="p-4 sm:p-7">
        <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2 sm:mb-3">
          <h3 className="text-base sm:text-xl leading-snug font-semibold text-text group-hover:text-accent-2 transition-colors duration-300">
            {project.title}
          </h3>
          <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5 sm:gap-2">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${lang === "fa" ? "ورود به سایت" : "Visit website"}`}
                className={siteClasses}
              >
                {globeIcon}
              </a>
            ) : (
              <span className={siteClasses}>{globeIcon}</span>
            )}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${lang === "fa" ? "سورس کد در گیت‌هاب" : "Source code on GitHub"}`}
                className={repoClasses}
              >
                {githubIcon}
              </a>
            ) : null}
          </div>
        </div>
        <p className="text-muted text-[13px] sm:text-[15px] leading-6 sm:leading-7 mb-4 sm:mb-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.tags.map((tag) => {
            const color = getTagColor(tag);
            const icon = getSkillIconKey(tag);
            return (
              <span
                key={tag}
                className="tech-tag"
                style={{ "--tag-color": color } as React.CSSProperties}
              >
                <span className="tech-tag-icon">
                  {icon ? (
                    <SkillIcon name={icon} className="h-4 w-4 shrink-0" />
                  ) : (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  )}
                </span>
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
