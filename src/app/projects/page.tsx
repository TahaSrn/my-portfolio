"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;
  const [active, setActive] = useState<string>(p.categories[0]);

  const visible =
    active === p.categories[0]
      ? p.items
      : p.items.filter((item) => item.category === active);

  return (
    <div>
      <section className="relative py-16 sm:py-24 border-b border-line/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p data-reveal className="reveal eyebrow">{p.pageLabel}</p>
          <h1
            data-reveal
            className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6"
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

          <div
            data-reveal
            className="reveal flex flex-wrap gap-3 mt-10"
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          >
            {p.categories.map((category) => (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === category
                    ? "bg-accent text-[#0b1412] font-semibold"
                    : "bg-bg-soft border border-line text-muted hover:text-text hover:border-line-light"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <article
                key={project.title}
                data-reveal
                className="reveal card-surface overflow-hidden group"
                style={{ "--reveal-delay": `${(index % 3) * 110}ms` } as React.CSSProperties}
              >
                <div className="relative h-56 bg-gradient-to-br from-[#1a2633] to-[#121a23] border-b border-line overflow-hidden">
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted">
                        {project.category}
                      </span>
                      <span className="text-accent/50 font-display text-sm">
                        {project.year}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-4/5 rounded-full bg-white/[0.08]" />
                      <div className="h-2 w-1/2 rounded-full bg-white/[0.05]" />
                      <div className="h-2 w-2/3 rounded-full bg-accent/10" />
                    </div>
                  </div>
                  <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-accent/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                  <div className="absolute top-6 right-6 text-accent/40 font-display text-3xl font-bold opacity-60">
                    0{index + 1}
                  </div>
                </div>
                <div className="p-7">
                  <h2 className="text-xl font-semibold text-text mb-3">
                    {project.title}
                  </h2>
                  <p className="text-muted text-sm leading-7 mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
