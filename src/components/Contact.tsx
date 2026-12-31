"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

export function Contact() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio — ${name || "Contact"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ochre)]">
        {t.contactKicker}
      </p>
      <h2 className="mt-3 font-display text-4xl text-[var(--cream)] sm:text-5xl">
        {t.contactTitle}
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        {t.contactLead}
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="block rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              {t.contactEmail}
            </p>
            <p className="mt-2 text-lg text-[var(--cream)]">{profile.email}</p>
          </a>
          <a
            href={profile.phoneHref}
            className="block rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              {t.contactPhone}
            </p>
            <p className="mt-2 text-lg text-[var(--cream)]">{profile.phone}</p>
          </a>
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              {t.contactPlace}
            </p>
            <p className="mt-2 text-lg text-[var(--cream)]">
              {profile.location[locale]}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {profile.availability[locale]}
            </p>
          </div>
          <p className="text-sm text-[var(--muted)]">{t.refsNote}</p>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6"
        >
          <label className="block text-sm text-[var(--muted)]">
            {t.contactFormName}
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-[var(--cream)] outline-none focus:border-[var(--ochre)]"
            />
          </label>
          <label className="mt-4 block text-sm text-[var(--muted)]">
            {t.contactFormEmail}
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-[var(--cream)] outline-none focus:border-[var(--ochre)]"
            />
          </label>
          <label className="mt-4 block text-sm text-[var(--muted)]">
            {t.contactFormMessage}
            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-2 w-full resize-y rounded-2xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-[var(--cream)] outline-none focus:border-[var(--ochre)]"
            />
          </label>
          <button
            type="submit"
            className="mt-5 rounded-full bg-[var(--ochre)] px-6 py-3 text-sm font-semibold text-[var(--ink)]"
          >
            {t.contactSubmit}
          </button>
          <p className="mt-3 text-xs text-[var(--muted)]">{t.contactNote}</p>
        </form>
      </div>
    </section>
  );
}
