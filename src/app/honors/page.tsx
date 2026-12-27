import { AchievementsSection } from "@/components/section/achievements-section";
import { CertificationsSection } from "@/components/section/certifications-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Honors & Certifications",
  description:
    "1st Prize Secfoo Competition, Founder Kolkata 1.0 Finalist, 3rd Prize IEEE GDTQW & BIS, National Rank 17 ML, and verified certifications.",
};

export default function HonorsPage() {
  return (
    <main className="flex min-h-dvh flex-col gap-16 py-6">
      <AchievementsSection />
      <CertificationsSection />
    </main>
  );
}
