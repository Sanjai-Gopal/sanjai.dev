import BlurFade from "@/components/magicui/blur-fade";
import { HeroPipeline } from "@/components/hero-pipeline";
import { HeroWordCycler } from "@/components/hero-word-cycler";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[84vh] flex-col items-center justify-center gap-10 py-10 text-center"
    >
      <div className="relative z-10 flex max-w-xl flex-col items-center gap-4">
        {/* Avatar with subtle breathing halo */}
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="relative group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#3d8be8]/25 via-emerald-500/15 to-transparent blur-lg opacity-65 transition-opacity duration-500 group-hover:opacity-100 animate-pulse" />
            <div className="relative overflow-hidden rounded-full border border-border/80 bg-card p-1 shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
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
          </div>
        </BlurFade>

        {/* Clean Name & Animated Role Cycler */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap items-center justify-center gap-2 text-lg sm:text-xl font-medium tracking-tight text-muted-foreground">
              <span>Hi, I&apos;m</span>
              <span className="font-display text-xl sm:text-2xl font-bold text-foreground">
                {sanjaiProfile.name}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-0.5 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                SKCET · 9.0 CGPA
              </span>
            </div>

            <div className="text-xs sm:text-sm font-medium text-[#3d8be8]">
              <HeroWordCycler />
            </div>
          </div>
        </BlurFade>

        {/* Bold Display Statement */}
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-foreground text-balance">
            I architect AI agents &amp; ship full-stack systems.
          </h1>
        </BlurFade>

        {/* Concise Bio */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <p className="max-w-lg text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Building zero-execution AI model security tools, multi-agent pipelines, and scalable platforms. 1st Prize Secfoo · Finalist Founder Kolkata 1.0 · 3rd Prize IEEE GDTQW &amp; BIS · National Rank 17 ML.
          </p>
        </BlurFade>

        {/* Clean Glossy Pill CTAs */}
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
              href="#resume"
              aria-label="View Resume on Website"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileText className="size-3.5" aria-hidden />
              <span>Resume</span>
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Interactive Live Architecture Strip */}
      <BlurFade delay={BLUR_FADE_DELAY * 6} className="w-full flex justify-center">
        <HeroPipeline />
      </BlurFade>

      {/* Minimalist 4-Metric Strip */}
      <BlurFade delay={BLUR_FADE_DELAY * 7} className="w-full max-w-4xl">
        <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 border-t border-border/60 text-left">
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
