import BlurFade from "@/components/magicui/blur-fade";
import { HeroPipeline } from "@/components/hero-pipeline";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[84vh] flex-col items-center justify-center gap-10 py-10 text-center"
    >
      {/* Pure Quentin Brivet-style Centered Editorial Stack */}
      <div className="relative z-10 flex max-w-[500px] flex-col items-center gap-4">
        {/* Avatar */}
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="relative group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#9747ff]/25 via-[#3d8be8]/20 to-emerald-500/20 blur-lg opacity-60 transition-opacity duration-500 group-hover:opacity-100 animate-pulse" />
            <div className="relative overflow-hidden rounded-full border border-border/80 bg-card p-1 shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
              <Image
                src={sanjaiProfile.avatarUrl}
                alt={`${sanjaiProfile.name} — AI & Full-Stack Systems Engineer`}
                width={256}
                height={256}
                priority
                quality={95}
                sizes="88px"
                className="size-20 sm:size-22 rounded-full object-cover object-[center_28%]"
              />
            </div>
          </div>
        </BlurFade>

        {/* I'm [Sanjai] + Currently at SKCET pill */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-2 text-lg sm:text-[22px] font-medium tracking-tight text-muted-foreground">
              <span>I&apos;m</span>
              <span className="group/name relative inline-flex items-center border-[1.5px] border-[#9747ff] dark:border-[#b088ff] px-2.5 py-0.5 font-display font-semibold text-foreground transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03]">
                <span className="pointer-events-none absolute -top-5 left-0 rounded-t bg-[#9747ff] dark:bg-[#b088ff] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover/name:opacity-100">
                  ◇ Sanjai
                </span>
                <span className="absolute -left-1 -top-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -right-1 -top-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -bottom-1 -left-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                <span className="absolute -bottom-1 -right-1 size-1.5 border border-[#9747ff] dark:border-[#b088ff] bg-background transition-transform duration-200 group-hover/name:scale-125" />
                {sanjaiProfile.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <span>Engineering at</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-xs">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                SKCET · 9.0 CGPA
              </span>
            </div>
          </div>
        </BlurFade>

        {/* Bold Editorial Statement */}
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.15] text-foreground text-balance">
            I architect AI agents &amp; ship full-stack systems.
          </h1>
        </BlurFade>

        {/* Concise Bio */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Building zero-execution AI model security tools, multi-agent pipelines, and scalable platforms. 1st Prize Secfoo · Finalist Founder Kolkata 1.0 · 3rd Prize IEEE GDTQW &amp; BIS · National Rank 17 ML.
          </p>
        </BlurFade>

        {/* Two Glossy Pill CTAs (Get in touch + Works) + Resume */}
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="#contact"
              className="btn-glossy-light inline-flex h-10 items-center justify-center rounded-full px-5 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              Get in touch
            </Link>
            <Link
              href="#projects"
              className="btn-glossy-blue inline-flex h-10 items-center justify-center rounded-full px-6 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              Works
            </Link>
            <Link
              href={sanjaiProfile.resumeUrl}
              download
              aria-label="Download ATS Resume"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Download className="size-3.5" aria-hidden />
              <span>Resume</span>
            </Link>
          </div>

          <p className="mt-4 text-[11px] text-muted-foreground/75">
            Press{" "}
            <kbd className="inline-flex items-center justify-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
              ⌘K
            </kbd>{" "}
            command menu ·{" "}
            <kbd className="inline-flex items-center justify-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
              C
            </kbd>{" "}
            comment ·{" "}
            <kbd className="inline-flex items-center justify-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
              D
            </kbd>{" "}
            theme
          </p>
        </BlurFade>
      </div>

      {/* Interactive Live Agentic Architecture Strip */}
      <BlurFade delay={BLUR_FADE_DELAY * 6} className="w-full flex justify-center">
        <HeroPipeline />
      </BlurFade>

      {/* Minimalist 4-Metric Strip */}
      <BlurFade delay={BLUR_FADE_DELAY * 6} className="w-full max-w-4xl">
        <div className="grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4 border-t border-border/60 text-left">
          {sanjaiProfile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative flex flex-col gap-0.5 overflow-hidden rounded-2xl border border-border/80 bg-card/40 p-4 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-[#3d8be8]/45 hover:bg-card hover:shadow-lg"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#3d8be8]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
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
