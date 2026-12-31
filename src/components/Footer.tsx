"use client";

import { profile } from "@/lib/content";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {profile.name}
        </p>
        <a
          href={profile.mlLab}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--cream)]"
        >
          ML-PRACTICE-LAB
        </a>
        <p>{t.footer}</p>
      </div>
    </footer>
  );
}
