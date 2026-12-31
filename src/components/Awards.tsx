"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Awards() {
  const { t } = useLanguage();

  return (
    <section id="concours" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
        {t.awardsKicker}
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
        {t.awardsTitle}
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {t.awards.map((award) => (
          <article
            key={award.title}
            className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
          >
            <h3 className="text-lg font-semibold text-[var(--cream)]">
              {award.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{award.meta}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
