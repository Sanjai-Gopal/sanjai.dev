import { ResumeSection } from "@/components/section/resume-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Interactive ATS-optimized 1-page resume for Sanjai, AI & Full-Stack Systems Engineer.",
};

export default function ResumePage() {
  return (
    <main className="flex min-h-dvh flex-col gap-12 py-6">
      <ResumeSection />
    </main>
  );
}
