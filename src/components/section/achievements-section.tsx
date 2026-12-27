"use client";

import { CertificateLightbox } from "@/components/certificate-lightbox";
import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { cn } from "@/lib/utils";
import { BookOpenCheck, BrainCircuit, Globe, Rocket, Trophy } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

const BLUR_FADE_DELAY = 0.04;

const achievementIcons = [Trophy, Rocket, BrainCircuit, Globe, BookOpenCheck];

export function AchievementsSection() {
  const [photo, setPhoto] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="achievements" className="flex min-h-0 flex-col gap-y-10 pt-2">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <SectionHeading
          eyebrow="Milestones & Recognition"
          title="Competitions, Hackathons & Honors"
          description="1st Prize at Secfoo, Founder Kolkata 1.0 Finalist, 3rd Prize at IEEE GDTQW & BIS, and Top 17 national ranking in applied machine learning."
        />
      </BlurFade>

      {/* Alternating Center-Spine Interactive Roadmap */}
      <div ref={timelineRef} className="relative mx-auto w-full max-w-4xl">
        {/* Background Track Spine (Left on mobile, Center on md+) */}
        <div
          aria-hidden
          className="absolute bottom-4 left-4 top-4 w-px bg-border/80 md:left-1/2 md:-translate-x-1/2"
        />
        {/* Scroll-Animated Glowing Progress Spine */}
        <motion.div
          aria-hidden
          style={{ height: spineHeight }}
          className="absolute left-4 top-4 w-px bg-gradient-to-b from-[#3d8be8] via-emerald-500 to-[#3d8be8] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="flex flex-col gap-8">
          {sanjaiProfile.achievements.map((achievement, index) => {
            const Icon = achievementIcons[index % achievementIcons.length];
            const isLeft = index % 2 === 0;
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <BlurFade
                key={achievement.title}
                delay={BLUR_FADE_DELAY * 2 + index * 0.04}
              >
                <div
                  className={cn(
                    "relative flex items-start md:items-center",
                    isLeft ? "md:justify-start" : "md:justify-end"
                  )}
                >
                  {/* Center / Left Milestone Node */}
                  <div className="absolute left-4 top-6 z-10 flex size-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#3d8be8]/50 bg-background shadow-[0_0_16px_rgba(61,139,232,0.28)] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <span className="text-[10px] font-semibold text-[#3d8be8]">
                      {stepNumber}
                    </span>
                  </div>

                  {/* Card Container (Right of spine on mobile; alternating left/right on md+) */}
                  <div
                    className={cn(
                      "w-full pl-11 md:w-[calc(50%-2.25rem)] md:pl-0",
                      isLeft ? "md:pr-2" : "md:pl-2"
                    )}
                  >
                    <motion.div
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 340, damping: 26 }}
                      className="group relative flex flex-col gap-3 overflow-hidden rounded-[20px] border border-black/[0.06] dark:border-white/[0.08] bg-card/85 p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors duration-300 hover:border-[#3d8be8]/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.1)]"
                    >
                      {/* Top Accent Sheen on Hover */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#3d8be8]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-secondary/70 text-[#3d8be8] transition-colors group-hover:border-[#3d8be8]/40 group-hover:bg-[#3d8be8]/10">
                          <Icon className="size-4.5" aria-hidden />
                        </span>
                        {"tag" in achievement && achievement.tag ? (
                          <span className="inline-flex rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                            {achievement.tag}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-display text-[15px] font-semibold text-foreground leading-snug transition-colors group-hover:text-[#3d8be8]">
                        {achievement.title}
                      </h3>

                      <p className="text-[13px] leading-relaxed text-muted-foreground">
                        {achievement.description}
                      </p>

                      {"photos" in achievement ? (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {achievement.photos.map((src, photoIndex) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setPhoto(src)}
                              aria-label={`View photo ${photoIndex + 1}`}
                              className="relative size-18 overflow-hidden rounded-xl border border-border/80 transition-all duration-300 hover:scale-105 hover:border-[#3d8be8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                            >
                              <Image
                                src={src}
                                alt={`${achievement.title} — photo ${photoIndex + 1}`}
                                fill
                                sizes="72px"
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </motion.div>
                  </div>
                </div>
              </BlurFade>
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
