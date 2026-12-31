"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { About } from "@/components/About";
import { AiLab } from "@/components/AiLab";
import { Awards } from "@/components/Awards";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export function Portfolio() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <AiLab />
        <Experience />
        <Projects />
        <Awards />
        <Education />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
