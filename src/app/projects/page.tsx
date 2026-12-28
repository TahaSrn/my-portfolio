"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { ProjectCard } from "@/components/ProjectCard";

export default function Projects() {
  const { t, lang } = useLanguage();
  const p = t.projects;

  return (
    <div>
      <section className="relative pt-10 pb-10 sm:pt-14 sm:pb-12 border-b border-line/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p data-reveal className="reveal eyebrow">{p.pageLabel}</p>
          <h1
            data-reveal
            className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-4"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            {p.title}
          </h1>
          <p
            data-reveal
            className="reveal text-muted text-base sm:text-lg leading-8 max-w-2xl"
            style={{ "--reveal-delay": "150ms" } as React.CSSProperties}
          >
            {p.subtitle}
          </p>
        </div>
      </section>

      <section className="relative pt-8 pb-16 sm:pt-10 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {p.items.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                lang={lang}
              />
            ))}
          </div>

          <div data-reveal className="reveal mt-10 flex justify-center">
            <a
              href="https://github.com/TahaSrn"
              target="_blank"
              rel="noopener noreferrer"
              className="github-more-box"
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
                  <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.223.682-.495 0-.245-.009-.892-.014-1.75-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.203 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.817 0 .274.18.594.688.494C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
                </svg>
                <span>{p.githubMore}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`github-more-arrow h-4 w-4 shrink-0 ${lang === "fa" ? "rotate-180" : ""}`}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
