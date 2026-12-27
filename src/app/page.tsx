import { AchievementsSection } from "@/components/section/achievements-section";
import { HeroSection } from "@/components/section/hero-section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col gap-16 sm:gap-20">
      <HeroSection />
      <AchievementsSection />

      <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
        <Link
          href="/projects"
          className="btn-glossy-blue inline-flex h-10 items-center gap-2 rounded-full px-6 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
        >
          <span>Explore all projects</span>
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <Link
          href="/resume"
          className="btn-glossy-light inline-flex h-10 items-center gap-2 rounded-full px-6 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
        >
          <span>Open ATS Resume</span>
        </Link>
      </div>
    </main>
  );
}
