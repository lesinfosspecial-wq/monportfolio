"use client";

import { profile } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

export function AiLab() {
  const { t } = useLanguage();

  return (
    <section id="ia" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
        {t.aiKicker}
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
        {t.aiTitle}
      </h2>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
        {t.aiLead}
      </p>

      <div className="mt-12">
        <h3 className="text-lg font-semibold text-[var(--cream)]">
          {t.aiPipelineTitle}
        </h3>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.aiPipeline.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-4 py-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--ochre)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--cream)]">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold text-[var(--cream)]">
          {t.aiAlgoTitle}
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {t.aiAlgos.map((algo) => (
            <article
              key={algo.title}
              className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
            >
              <h4 className="font-semibold text-[var(--cream)]">{algo.title}</h4>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {algo.text}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--sage)]">
          {t.aiHybridTitle}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
          {t.aiHybrid}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          {t.aiLabNote}
        </p>
        <a
          href={profile.mlLab}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-[var(--ochre)] px-6 py-3 text-sm font-semibold text-[var(--ink)]"
        >
          {t.aiLabCta}
        </a>
      </div>

      <div className="mt-6 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--sage)]">
          {t.aiPlatformsTitle}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
          {t.aiPlatforms}
        </p>
        <a
          href={profile.huggingFace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-[var(--cream)]"
        >
          {t.aiHuggingFaceCta}
        </a>
      </div>
    </section>
  );
}
