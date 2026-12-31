"use client";

import Image from "next/image";
import { profile } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { locale, t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(224,162,74,0.16),transparent_42%),radial-gradient(circle_at_20%_80%,rgba(143,191,168,0.08),transparent_36%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
            {t.heroEyebrow}
          </p>
          <h1 className="font-display text-5xl leading-[0.95] text-[var(--cream)] sm:text-7xl">
            Emmanuel
            <br />
            Turanus
            <span className="block text-[var(--ochre)]">SANTOS</span>
          </h1>
          <p className="mt-6 text-sm uppercase tracking-[0.32em] text-[var(--sage)]">
            {t.heroStack}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
            {t.heroLead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projets"
              className="rounded-full bg-[var(--ochre)] px-6 py-3 text-sm font-semibold text-[var(--ink)]"
            >
              {t.ctaWork}
            </a>
            <a
              href="#ia"
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-[var(--cream)]"
            >
              {t.aiTitle}
            </a>
          </div>
          <p className="mt-6 text-sm text-[var(--muted)]">
            {profile.location[locale]} · {profile.availability[locale]}
          </p>
        </div>

        <aside className="self-end rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[var(--ochre)] sm:h-24 sm:w-24">
              <Image
                src={profile.photoPath}
                alt={profile.name}
                fill
                priority
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--ochre)]">
                Freelance
              </p>
              <p className="mt-2 font-display text-2xl text-[var(--cream)] sm:text-3xl">
                {t.heroCardTitle}
              </p>
            </div>
          </div>
          <div className="mt-6">
            <dl className="space-y-4">
              {t.identity.map((row) => (
                <div
                  key={row.k}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3"
                >
                  <dt className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                    {row.k}
                  </dt>
                  <dd className="text-right text-sm text-[var(--cream)]">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden border-y border-[var(--line)] bg-[var(--line)] sm:grid-cols-4">
        {t.stats.map((stat) => (
          <div key={stat.label} className="bg-[var(--ink)] px-5 py-6 sm:px-8">
            <p className="font-display text-3xl text-[var(--ochre)]">{stat.value}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
