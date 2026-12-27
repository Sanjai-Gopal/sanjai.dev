import BlurFade from "@/components/magicui/blur-fade";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroFloatingObjects } from "@/components/hero-floating-objects";
import { LiveStatusPill } from "@/components/live-status-pill";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section id="hero" className="relative flex flex-col items-center gap-8 pt-6 sm:pt-10 text-center">
      <HeroFloatingObjects />
      {/* Centered Editorial Stack (Quentin Brivet-inspired canvas) */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <LiveStatusPill />
        </BlurFade>

        {/* Avatar */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="relative group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#9747ff]/25 via-[#3d8be8]/20 to-emerald-500/20 blur-xl opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-full border border-border/80 bg-card p-1 shadow-2xl">
              <Image
                src={sanjaiProfile.avatarUrl}
                alt={`${sanjaiProfile.name} — AI & Full-Stack Systems Engineer`}
                width={320}
                height={320}
                priority
                quality={95}
                sizes="128px"
                className="size-24 sm:size-28 rounded-full object-cover object-[center_28%]"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 flex items-center gap-1 rounded-full border border-emerald-500/35 bg-background/95 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-500 shadow-md backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>ACTIVE</span>
            </div>
          </div>
        </BlurFade>

        {/* Figma-style Selection Bounding Box around Name */}
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xl sm:text-2xl font-medium tracking-tight text-muted-foreground">
            <span>I&apos;m</span>
            <span className="relative inline-flex items-center border-[1.5px] border-[#9747ff] dark:border-[#b088ff] px-3 py-0.5 font-display font-bold text-foreground">
              {/* 4 Figma corner resize handles */}
              <span className="absolute -left-1 -top-1 size-2 border-[1.5px] border-[#9747ff] dark:border-[#b088ff] bg-background" />
              <span className="absolute -right-1 -top-1 size-2 border-[1.5px] border-[#9747ff] dark:border-[#b088ff] bg-background" />
              <span className="absolute -bottom-1 -left-1 size-2 border-[1.5px] border-[#9747ff] dark:border-[#b088ff] bg-background" />
              <span className="absolute -bottom-1 -right-1 size-2 border-[1.5px] border-[#9747ff] dark:border-[#b088ff] bg-background" />
              {sanjaiProfile.name}
            </span>
            <span className="text-base sm:text-lg">·</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs sm:text-sm font-semibold text-foreground shadow-xs">
              <span className="size-1.5 rounded-full bg-[#3d8be8]" />
              SKCET · 9.0 CGPA
            </span>
          </div>
        </BlurFade>

        {/* Bold Editorial Statement */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.03em] leading-[1.1] text-foreground text-balance">
            I architect autonomous AI agents &amp; ship full-stack systems.
          </h1>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <p className="max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            {sanjaiProfile.heroDescription}
          </p>
        </BlurFade>

        {/* Tactile Glossy Pill CTAs */}
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="#projects"
              className="btn-glossy-blue inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold cursor-pointer"
            >
              <span>View Works</span>
              <ArrowDown className="size-4" aria-hidden />
            </Link>
            <Link
              href={sanjaiProfile.resumeUrl}
              download
              className="btn-glossy-light inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold cursor-pointer"
            >
              <Download className="size-4" aria-hidden />
              <span>Resume (ATS)</span>
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
            <CopyEmailButton email={sanjaiProfile.email} />
            <Link
              href={sanjaiProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-4" aria-hidden />
            </Link>
            <Link
              href={sanjaiProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="size-4" aria-hidden />
            </Link>
          </div>

          <p className="mt-3 text-[11px] text-muted-foreground/80">
            Press{" "}
            <kbd className="inline-flex items-center justify-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground shadow-2xs">
              C
            </kbd>{" "}
            to pin a note ·{" "}
            <kbd className="inline-flex items-center justify-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground shadow-2xs">
              D
            </kbd>{" "}
            for theme
          </p>
        </BlurFade>
      </div>

      {/* Key Metric Highlights — Crisp Minimalist Bar */}
      <BlurFade delay={BLUR_FADE_DELAY * 7} className="w-full">
        <div className="grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4 border-t border-border/70 text-left">
          {sanjaiProfile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col gap-0.5 rounded-2xl border border-border bg-card/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3d8be8]/40 hover:shadow-lg"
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
