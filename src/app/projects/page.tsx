import { ProjectsSection } from "@/components/section/projects-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering projects by Sanjai: WeightGuard Web, Spend It Right (EnCode 2027), HarvestAI, CareNest AI, Swasthya Sathi AI, AQI24, and more.",
};

export default function ProjectsPage() {
  return (
    <main className="flex min-h-dvh flex-col gap-12 py-6">
      <ProjectsSection />
    </main>
  );
}
