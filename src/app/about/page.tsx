import { AboutSection } from "@/components/section/about-section";
import { EducationSection } from "@/components/section/education-section";
import { FreelancingSection } from "@/components/section/freelancing-section";
import { SkillsSection } from "@/components/section/skills-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, technical skills, SKCET B.Tech AI & Data Science education, and consulting services by Sanjai.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-dvh flex-col gap-16 py-6">
      <AboutSection />
      <SkillsSection />
      <EducationSection />
      <FreelancingSection />
    </main>
  );
}
