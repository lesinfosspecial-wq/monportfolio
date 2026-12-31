import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Emmanuel Turanus SANTOS — Développeur & praticien IA",
  description:
    "Portfolio d’Emmanuel Turanus SANTOS : développeur freelance web, mobile, data science et intelligence artificielle. Master 1 IA à l’IFRI.",
  authors: [{ name: "Emmanuel Turanus SANTOS" }],
  keywords: [
    "Emmanuel Turanus SANTOS",
    "développeur",
    "machine learning",
    "data science",
    "Flutter",
    "Laravel",
    "Next.js",
    "IA",
    "Bénin",
    "freelance",
  ],
  openGraph: {
    title: "Emmanuel Turanus SANTOS — Développeur & praticien IA",
    description:
      "Web, mobile, data science et intelligence artificielle. Portfolio professionnel prêt à partager.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--ink)] text-[var(--cream)]">
        {children}
      </body>
    </html>
  );
}
