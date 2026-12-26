import React from "react";
import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-[680px] px-4">
      <Hero />
      <TechStack />
      <ProjectsSection />
      <ExperienceSection />
      <ContactFooter />
    </main>
  );
}
