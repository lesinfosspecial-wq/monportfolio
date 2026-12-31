"use client";

import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="apropos" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
        {t.aboutKicker}
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
        {t.aboutTitle}
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5 text-lg leading-8 text-[var(--muted)]">
          {t.aboutBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="space-y-3">
          {t.aboutPoints.map((point) => (
            <li
              key={point}
              className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--cream)]"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
