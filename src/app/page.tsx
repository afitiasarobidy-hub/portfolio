"use client";

import { useScrollAnimations } from "@/hooks/use-scroll-animations";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { AboutSection } from "@/components/sections/about/about-section";
import { JourneySection } from "@/components/sections/journey/journey-section";
import { SkillsSection } from "@/components/sections/skills/skills-section";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { ContactSection } from "@/components/sections/contact/contact-section";

export default function HomePage() {
  useScrollAnimations();

  return (
    <main className="relative min-h-screen">
      <div
        className="fixed inset-0 bg-grid opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <HeroSection />
      <AboutSection />
      <JourneySection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}