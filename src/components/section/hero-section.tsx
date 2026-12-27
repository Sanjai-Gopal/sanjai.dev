import BlurFade from "@/components/magicui/blur-fade";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { ArrowUpRight, Award, BrainCircuit, FileText, Sparkles, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[78vh] flex-col items-center justify-center gap-10 py-10 text-center"
    >
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
        {/* Clean Avatar */}
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="relative group">
            <div className="relative overflow-hidden rounded-full border border-border/80 bg-card p-1 shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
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

        {/* Executive Availability & Identity Pill */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-500/25 bg-card/85 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-semibold text-foreground">{sanjaiProfile.name}</span>
            <span className="text-border">•</span>
            <span>Open to AI Engineering &amp; Consulting</span>
          </div>
        </BlurFade>

        {/* Natural, Confident Display Headline */}
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-foreground text-balance">
            AI &amp; Full-Stack Systems Engineer.
          </h1>
        </BlurFade>

        {/* Human, Grounded Bio */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <p className="max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Designing and shipping production web platforms, autonomous AI agents, and model security tooling—from concept to verified deployment.
          </p>
        </BlurFade>

        {/* Clean Action Bar */}
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-glossy-blue inline-flex h-10 items-center gap-1.5 rounded-full px-6 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              <span>View Works</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="btn-glossy-light inline-flex h-10 items-center justify-center rounded-full px-5 text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.97]"
            >
              Get in touch
            </Link>
            <Link
              href="/resume"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileText className="size-3.5" aria-hidden />
              <span>Resume</span>
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Attractive Executive Credentials Bar */}
      <BlurFade delay={BLUR_FADE_DELAY * 6} className="w-full max-w-4xl">
        <div className="grid grid-cols-2 divide-y divide-border/60 overflow-hidden rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-card/85 shadow-[0_8px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {sanjaiProfile.metrics.map((metric, idx) => {
            const icons = [Trophy, Sparkles, Award, BrainCircuit];
            const styles = [
              "bg-amber-500/12 text-amber-500 group-hover:bg-amber-500/20",
              "bg-[#3d8be8]/12 text-[#3d8be8] group-hover:bg-[#3d8be8]/20",
              "bg-emerald-500/12 text-emerald-500 group-hover:bg-emerald-500/20",
              "bg-[#9747ff]/12 text-[#9747ff] dark:text-[#b088ff] group-hover:bg-[#9747ff]/20",
            ];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={metric.label}
                className="group relative flex items-center gap-3 px-4 py-4 text-left transition-colors duration-200 hover:bg-secondary/45"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#3d8be8]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 ${styles[idx % styles.length]}`}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="font-display text-sm sm:text-base font-bold tracking-tight text-foreground">
                    {metric.value}
                  </span>
                  <span className="truncate text-[11px] font-medium text-muted-foreground">
                    {metric.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </BlurFade>
    </section>
  );
}
