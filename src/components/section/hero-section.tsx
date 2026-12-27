import BlurFade from "@/components/magicui/blur-fade";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LiveStatusPill } from "@/components/live-status-pill";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center gap-8 pt-6 sm:pt-12 text-center"
    >
      <div className="flex max-w-2xl flex-col items-center gap-5">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <LiveStatusPill />
        </BlurFade>

        {/* Clean Avatar + Name Identity */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center gap-4">
            <div className="relative overflow-hidden rounded-full border border-border/80 bg-card p-1 shadow-xl">
              <Image
                src={sanjaiProfile.avatarUrl}
                alt={`${sanjaiProfile.name} — AI & Full-Stack Systems Engineer`}
                width={256}
                height={256}
                priority
                quality={95}
                sizes="96px"
                className="size-20 sm:size-24 rounded-full object-cover object-[center_28%]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-lg sm:text-xl font-medium tracking-tight text-muted-foreground">
              <span>I&apos;m</span>
              <span className="group/name relative inline-flex items-center border-[1.5px] border-[#9747ff] dark:border-[#b088ff] px-2.5 py-0.5 font-display font-bold text-foreground transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03]">
                <span className="pointer-events-none absolute -top-5 left-0 rounded-t bg-[#9747ff] dark:bg-[#b088ff] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover/name:opacity-100">
                  ◇ Sanjai
                </span>
                <span className="absolute -left-1 -top-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -right-1 -top-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -bottom-1 -left-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -bottom-1 -right-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                {sanjaiProfile.name}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-0.5 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                B.Tech AI &amp; DS · SKCET (9.0 CGPA)
              </span>
            </div>
          </div>
        </BlurFade>

        {/* Punchy Minimal Headline */}
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-foreground text-balance">
            Engineering autonomous AI agents &amp; full-stack systems.
          </h1>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <p className="max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            {sanjaiProfile.heroDescription}
          </p>
        </BlurFade>

        {/* Clean Single-Row Actions */}
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Link
              href="#projects"
              className="btn-glossy-blue inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              <span>View Works</span>
              <ArrowDown className="size-3.5" aria-hidden />
            </Link>
            <Link
              href={sanjaiProfile.resumeUrl}
              download
              className="btn-glossy-light inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              <Download className="size-3.5" aria-hidden />
              <span>Resume</span>
            </Link>
            <CopyEmailButton email={sanjaiProfile.email} />
            <Link
              href={sanjaiProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-4" aria-hidden />
            </Link>
            <Link
              href={sanjaiProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="size-4" aria-hidden />
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Key Metric Highlights */}
      <BlurFade delay={BLUR_FADE_DELAY * 6} className="w-full">
        <div className="grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4 border-t border-border/60 text-left">
          {sanjaiProfile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col gap-0.5 rounded-2xl border border-border/80 bg-card/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3d8be8]/40 hover:bg-card"
            >
              <span className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {metric.value}
              </span>
              <span className="text-xs font-semibold text-foreground/90">
                {metric.label}
              </span>
              <span className="text-[11px] text-muted-foreground leading-normal">
                {metric.description}
              </span>
            </div>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
