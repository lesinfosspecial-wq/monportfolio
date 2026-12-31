"use client";

import { useMemo, useState } from "react";
import { projectLinks, type ProjectId } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

function getProjectHref(id: ProjectId) {
  const href = projectLinks[id].trim();
  return href.startsWith("http://") || href.startsWith("https://") ? href : "";
}

export function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () =>
      t.projects.filter((project) => filter === "all" || project.cat === filter),
    [filter, t.projects],
  );

  return (
    <section id="projets" className="border-y border-[var(--line)] bg-[var(--ink-2)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
          {t.projectsKicker}
        </p>
        <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
          {t.projectsTitle}
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {t.filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[var(--ochre)] font-semibold text-[var(--ink)]"
                    : "border border-[var(--line)] text-[var(--muted)] hover:text-[var(--cream)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {visible.map((project) => {
            const href = getProjectHref(project.id);
            return (
              <article
                key={project.id}
                className="flex flex-col rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--ochre)]">
                  {project.tag}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--cream)]">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">
                  {project.text}
                </p>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit rounded-full bg-[var(--ochre)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
                  >
                    {t.projectLinkCta}
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
