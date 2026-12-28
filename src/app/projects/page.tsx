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
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {p.items.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                lang={lang}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
