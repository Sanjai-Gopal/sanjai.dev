"use client";

import { CertificateLightbox } from "@/components/certificate-lightbox";
import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import { sanjaiProfile } from "@/data/sanjai-profile";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  BrainCircuit,
  Globe,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import Image from "next/image";
import type React from "react";
import { useState } from "react";

const BLUR_FADE_DELAY = 0.04;

const milestoneIcons = [
  Rocket,
  Award,
  BrainCircuit,
  Globe,
  BookOpenCheck,
  Globe,
  Sparkles,
  Rocket,
  Trophy,
  Sparkles,
  BookOpenCheck,
];

function HonorBentoCard({
  honor,
  idx,
}: {
  honor: (typeof sanjaiProfile.achievements)[number];
  idx: number;
}) {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const glowColors = [
    "rgba(245, 158, 11, 0.14)",
    "rgba(61, 139, 232, 0.14)",
    "rgba(16, 185, 129, 0.14)",
  ];
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${glowColors[idx % 3]}, transparent 80%)`;

  const badgeLabels = ["1st Place", "National Finalist", "3rd Place"];
  const accents = [
    "from-amber-500/12 via-transparent to-transparent border-amber-500/25",
    "from-[#3d8be8]/12 via-transparent to-transparent border-[#3d8be8]/25",
    "from-emerald-500/12 via-transparent to-transparent border-emerald-500/25",
  ];
  const iconColors = [
    "text-amber-500 bg-amber-500/10",
    "text-[#3d8be8] bg-[#3d8be8]/10",
    "text-emerald-500 bg-emerald-500/10",
  ];

  return (
    <motion.div
      onMouseMove={onMouseMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[20px] border bg-gradient-to-b bg-card p-5 shadow-sm transition-shadow hover:shadow-xl ${accents[idx]}`}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`flex size-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${iconColors[idx]}`}
          >
            {idx === 0 ? (
              <Trophy className="size-4.5" aria-hidden />
            ) : idx === 1 ? (
              <Sparkles className="size-4.5" aria-hidden />
            ) : (
              <Award className="size-4.5" aria-hidden />
            )}
          </span>
          <span className="rounded-full border border-border/80 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
            {badgeLabels[idx]}
          </span>
        </div>

        <h3 className="font-display text-base font-semibold tracking-tight text-foreground leading-snug">
          {honor.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          {honor.description}
        </p>
      </div>

      {"tag" in honor && honor.tag ? (
        <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-border/50 text-[11px] font-medium text-muted-foreground">
          <span>{honor.tag}</span>
          {"url" in honor && honor.url ? (
            <a
              href={honor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#3d8be8] hover:underline"
            >
              Verify
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          ) : null}
        </div>
      ) : null}
    </motion.div>
  );
}

export function AchievementsSection() {
  const [photo, setPhoto] = useState<string | null>(null);

  const featuredHonors = sanjaiProfile.achievements.slice(0, 3);
  const roadmapMilestones = sanjaiProfile.achievements.slice(3);

  return (
    <section id="achievements" className="flex min-h-0 flex-col gap-y-12 pt-2">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <SectionHeading
          eyebrow="Recognition"
          title="Honors & Engineering Roadmap"
          description="Competitive awards, national hackathon placements, and verified technical benchmarks."
        />
      </BlurFade>

      {/* Top 3 Flagship Honors — Executive Bento Podium */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {featuredHonors.map((honor, idx) => (
          <BlurFade key={honor.title} delay={BLUR_FADE_DELAY * 2 + idx * 0.06}>
            <HonorBentoCard honor={honor} idx={idx} />
          </BlurFade>
        ))}
      </div>

      {/* Connected Visual Roadmap */}
      <div className="relative mx-auto w-full max-w-4xl">
        {/* Subtle Gradient Vertical Rail */}
        <div
          aria-hidden
          className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-[#3d8be8]/60 via-emerald-500/40 to-transparent sm:left-6"
        />

        <div className="flex flex-col gap-5">
          {roadmapMilestones.map((item, idx) => {
            const Icon = milestoneIcons[idx % milestoneIcons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex items-start gap-4 sm:gap-6"
              >
                {/* Glowing Icon Node on the Rail */}
                <div className="relative z-10 mt-4 flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-card text-[#3d8be8] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#3d8be8]/50 group-hover:shadow-[0_0_20px_rgba(61,139,232,0.28)] sm:size-12">
                  <Icon className="size-4.5 sm:size-5" aria-hidden />
                </div>

                {/* Connected Roadmap Card */}
                <div className="relative flex-1 overflow-hidden rounded-[20px] border border-black/[0.06] dark:border-white/[0.07] bg-card/80 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#3d8be8]/40 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
                  {/* Top-edge hover accent */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#3d8be8]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5">
                    <h4 className="font-display text-sm sm:text-base font-semibold text-foreground transition-colors group-hover:text-[#3d8be8]">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2">
                      {"tag" in item && item.tag ? (
                        <span className="rounded-full border border-border/80 bg-secondary/75 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {item.tag}
                        </span>
                      ) : null}
                      {"url" in item && item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${item.title}`}
                          className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background px-2.5 py-0.5 text-[11px] font-medium text-[#3d8be8] hover:underline"
                        >
                          Verify
                          <ArrowUpRight className="size-3" aria-hidden />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  {"photos" in item ? (
                    <div className="flex flex-wrap gap-2 pt-3">
                      {item.photos.map((src, photoIndex) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setPhoto(src)}
                          aria-label={`View photo ${photoIndex + 1}`}
                          className="relative size-16 overflow-hidden rounded-xl border border-border/80 transition-transform duration-200 hover:scale-105 hover:border-[#3d8be8]/60 cursor-pointer"
                        >
                          <Image
                            src={src}
                            alt={`${item.title} — photo ${photoIndex + 1}`}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <CertificateLightbox
        open={Boolean(photo)}
        title="BIS Smart Consumer Intercollege Hackathon"
        subtitle="3rd Prize — presenting the ComplyAI project"
        src={photo ?? undefined}
        kind="image"
        onClose={() => setPhoto(null)}
      />
    </section>
  );
}
