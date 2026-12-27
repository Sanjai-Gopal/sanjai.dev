"use client";

import { CertificateLightbox } from "@/components/certificate-lightbox";
import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { ArrowUpRight, Award, Sparkles, Trophy } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import Image from "next/image";
import type React from "react";
import { useState } from "react";

const BLUR_FADE_DELAY = 0.04;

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
        <div className="relative z-10 pt-2 border-t border-border/50 text-[11px] font-medium text-muted-foreground">
          {honor.tag}
        </div>
      ) : null}
    </motion.div>
  );
}

export function AchievementsSection() {
  const [photo, setPhoto] = useState<string | null>(null);

  const featuredHonors = sanjaiProfile.achievements.slice(0, 3);
  const milestoneLedger = sanjaiProfile.achievements.slice(3);

  return (
    <section id="achievements" className="flex min-h-0 flex-col gap-y-10 pt-2">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <SectionHeading
          eyebrow="Recognition"
          title="Honors & Engineering Milestones"
          description="Competitive awards, national hackathon placements, and verified technical benchmarks."
        />
      </BlurFade>

      {/* Top 3 Flagship Honors — Executive Bento Podium with Cursor Spotlight */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {featuredHonors.map((honor, idx) => (
          <BlurFade key={honor.title} delay={BLUR_FADE_DELAY * 2 + idx * 0.06}>
            <HonorBentoCard honor={honor} idx={idx} />
          </BlurFade>
        ))}
      </div>

      {/* Editorial Milestone Ledger (Clean Scannable Rows) */}
      <BlurFade delay={BLUR_FADE_DELAY * 4}>
        <div className="overflow-hidden rounded-[20px] border border-border/80 bg-card/60 divide-y divide-border/60">
          {milestoneLedger.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col gap-3 p-5 transition-colors hover:bg-secondary/35 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
              <div className="flex flex-col gap-1.5 sm:max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-display text-sm sm:text-[15px] font-semibold text-foreground group-hover:text-[#3d8be8] transition-colors">
                    {item.title}
                  </h4>
                  {"tag" in item && item.tag ? (
                    <span className="rounded-full border border-border/70 bg-background/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {item.tag}
                    </span>
                  ) : null}
                </div>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {"photos" in item ? (
                  <div className="flex flex-wrap gap-2 pt-2">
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

              <ArrowUpRight
                className="hidden size-4 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3d8be8] sm:block"
                aria-hidden
              />
            </div>
          ))}
        </div>
      </BlurFade>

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
