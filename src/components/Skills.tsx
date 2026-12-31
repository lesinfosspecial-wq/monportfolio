"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="competences" className="border-y border-[var(--line)] bg-[var(--ink-2)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
          {t.skillsKicker}
        </p>
        <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
          {t.skillsTitle}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {t.skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6"
            >
              <h3 className="text-lg font-semibold text-[var(--cream)]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[var(--muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
