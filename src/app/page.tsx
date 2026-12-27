import { AboutSection } from "@/components/section/about-section";
import { AchievementsSection } from "@/components/section/achievements-section";
import { CertificationsSection } from "@/components/section/certifications-section";
import { ContactSection } from "@/components/section/contact-section";
import { EducationSection } from "@/components/section/education-section";
import { FreelancingSection } from "@/components/section/freelancing-section";
import { HeroSection } from "@/components/section/hero-section";
import { ProjectsSection } from "@/components/section/projects-section";
import { ResumeSection } from "@/components/section/resume-section";
import { SkillsSection } from "@/components/section/skills-section";

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col gap-16 sm:gap-24">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <AchievementsSection />
      <SkillsSection />
      <CertificationsSection />
      <FreelancingSection />
      <EducationSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
