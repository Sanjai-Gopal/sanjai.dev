import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { HeroSection } from "@/components/section/hero-section";
import { SectionHeading } from "@/components/section/section-heading";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  const featuredProjects = sanjaiProfile.projects.slice(0, 4);

  return (
    <main className="flex min-h-dvh flex-col gap-16 sm:gap-20">
      <HeroSection />

      {/* Selected Works Preview — Full catalog lives on /projects */}
      <section className="flex flex-col gap-y-7">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <SectionHeading
            eyebrow="Selected Works"
            title="Featured Engineering Projects"
            description="Highlights from autonomous AI agents, model supply-chain security, and full-stack platforms."
          />
        </BlurFade>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 2 + idx * 0.05}>
              <ProjectCard
                title={project.title}
                description={project.description}
                tags={project.technologies}
                category={"category" in project ? project.category : undefined}
                highlight={"highlight" in project ? project.highlight : undefined}
                github={project.github}
                live={project.live}
                image={project.image}
                imageAlt={project.imageAlt}
              />
            </BlurFade>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Link
            href="/projects"
            className="btn-glossy-light inline-flex h-10 items-center gap-2 rounded-full px-6 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
          >
            <span>Explore all {sanjaiProfile.projects.length} projects</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
