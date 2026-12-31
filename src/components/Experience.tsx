"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="parcours" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
        {t.pathKicker}
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
        {t.pathTitle}
      </h2>
      <ol className="mt-12 space-y-0">
        {t.experience.map((item) => (
          <li
            key={`${item.org}-${item.role}`}
            className="grid gap-3 border-l border-[var(--line)] py-6 pl-6 sm:grid-cols-[180px_1fr] sm:gap-8"
          >
            <p className="text-sm text-[var(--ochre)]">{item.period}</p>
            <div>
              <h3 className="text-xl font-semibold text-[var(--cream)]">
                {item.role}
              </h3>
              <p className="mt-1 text-sm text-[var(--sage)]">{item.org}</p>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
                {item.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
        <h3 className="text-lg font-semibold text-[var(--cream)]">
          {t.otherRolesTitle}
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
          {t.otherRoles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
