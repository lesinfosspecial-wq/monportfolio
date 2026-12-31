"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Education() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-[var(--line)] bg-[var(--ink-2)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
          {t.eduKicker}
        </p>
        <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
          {t.eduTitle}
        </h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ol className="space-y-5">
            {t.education.map((item) => (
              <li
                key={item.title}
                className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
              >
                <p className="text-sm text-[var(--ochre)]">{item.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--cream)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.place}</p>
              </li>
            ))}
          </ol>
          <div className="space-y-5">
            <article className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5">
              <h3 className="text-lg font-semibold text-[var(--cream)]">
                {t.internshipTitle}
              </h3>
              <p className="mt-3 leading-7 text-[var(--muted)]">{t.internship}</p>
            </article>
            <article className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5">
              <h3 className="text-lg font-semibold text-[var(--cream)]">
                {t.certsTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {t.certs.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
