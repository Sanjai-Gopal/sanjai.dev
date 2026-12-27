"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Github, ShieldCheck } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: readonly string[];
  category?: string;
  highlight?: string;
  github?: string;
  live?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  tags,
  highlight,
  github,
  live,
  image,
  imageAlt,
  className,
}: ProjectCardProps) {
  const hasLinks = Boolean(live || github);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(61, 139, 232, 0.12), transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-black/[0.06] dark:border-white/[0.07] bg-card p-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3d8be8]/45 hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Inset Rounded Thumbnail (Quentin Brivet card anatomy) */}
      <div className="relative aspect-video shrink-0 overflow-hidden rounded-[14px] bg-muted">
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? `${title} project screenshot`}
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary/10 via-muted to-background">
            <ShieldCheck className="relative size-10 text-primary/50" aria-hidden />
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"
          aria-hidden
        />
        <div className="absolute right-2.5 top-2.5 flex gap-1.5">
          {live ? (
            <Link
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo`}
              onClick={(e) => e.stopPropagation()}
              className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all hover:bg-[#1f8bff] hover:border-[#5fc3ff]"
            >
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          ) : null}
          {github ? (
            <Link
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} source code`}
              onClick={(e) => e.stopPropagation()}
              className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all hover:bg-black/90 hover:border-white/40"
            >
              <Github className="size-4" aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Card Footer Strip & Details */}
      <div className="flex flex-1 flex-col gap-3 px-2.5 pb-2.5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold text-foreground leading-snug group-hover:text-[#3d8be8] transition-colors">
            {title}
          </h3>
          {highlight ? (
            <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
              {highlight}
            </span>
          ) : null}
        </div>

        <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>

        <div className="mt-auto flex flex-col gap-3 pt-1">
          {tags && tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="h-5.5 rounded-full border border-border/80 bg-secondary/60 px-2.5 text-[11px] font-medium text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
          {hasLinks ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-border/60">
              {live ? (
                <Link
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3d8be8] underline-offset-4 transition-colors hover:underline"
                >
                  Live System
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              ) : null}
              {github ? (
                <Link
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  <Github className="size-3.5" aria-hidden />
                  Source Code
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
