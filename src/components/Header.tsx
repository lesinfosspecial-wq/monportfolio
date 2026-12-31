"use client";

import Image from "next/image";
import { useState } from "react";
import { cvDownloadPath, profile } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
  const { locale, t, toggle } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--ink)_82%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-[var(--ochre)]">
            <Image
              src={profile.photoPath}
              alt={profile.name}
              fill
              sizes="36px"
              className="object-cover object-top"
            />
          </span>
          <span className="hidden text-sm tracking-wide text-[var(--cream)] sm:block">
            Emmanuel SANTOS
          </span>
        </a>

        <nav className="hidden items-center gap-4 xl:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--cream)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold tracking-widest text-[var(--cream)] transition-colors hover:border-[var(--ochre)] hover:text-[var(--ochre)]"
          >
            {t.langLabel}
          </button>
          <a
            href={cvDownloadPath(locale)}
            className="hidden rounded-full bg-[var(--ochre)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] md:inline-flex"
          >
            {t.ctaCv}
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] xl:hidden"
            aria-expanded={open}
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-4 bg-[var(--cream)]" />
              <span className="block h-px w-4 bg-[var(--cream)]" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--line)] px-5 py-4 xl:hidden">
          <nav className="flex flex-col gap-3">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--cream)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvDownloadPath(locale)}
              className="mt-2 text-sm font-semibold text-[var(--ochre)]"
              onClick={() => setOpen(false)}
            >
              {t.ctaCv}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
