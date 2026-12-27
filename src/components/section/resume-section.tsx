"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useState } from "react";

const BLUR_FADE_DELAY = 0.04;

export function ResumeSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="resume" className="flex min-h-0 flex-col gap-y-7 pt-2">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Interactive ATS Resume"
          description="Single-column, ATS-verified 1-page resume—view directly inside the browser, expand to full height, or download as PDF."
        />
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <div className="overflow-hidden rounded-[22px] border border-black/[0.08] dark:border-white/[0.08] bg-card shadow-[0_12px_36px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.45)]">
          {/* Executive Document Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-secondary/40 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-xl border border-border bg-card text-[#3d8be8] shadow-2xs">
                <FileText className="size-4" aria-hidden />
              </span>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-semibold text-foreground">
                  Sanjai_Resume.pdf
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                  <CheckCircle2 className="size-3 text-emerald-500" aria-hidden />
                  1 Page · Single-Column ATS Ready
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary cursor-pointer"
              >
                {expanded ? (
                  <>
                    <Minimize2 className="size-3.5" aria-hidden />
                    <span>Compact</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="size-3.5" aria-hidden />
                    <span>Expand</span>
                  </>
                )}
              </button>

              <a
                href={sanjaiProfile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <ExternalLink className="size-3.5" aria-hidden />
                <span>Open Tab</span>
              </a>

              <a
                href={sanjaiProfile.resumeUrl}
                download
                className="btn-glossy-blue inline-flex h-8.5 items-center gap-1.5 rounded-full px-4 text-xs font-semibold cursor-pointer active:scale-[0.97]"
              >
                <Download className="size-3.5" aria-hidden />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Embedded In-Page PDF Viewer */}
          <div className="relative w-full bg-muted/30">
            <iframe
              src={`${sanjaiProfile.resumeUrl}#view=FitH&toolbar=0`}
              title="Sanjai — Interactive ATS Resume"
              className={cn(
                "w-full border-0 transition-all duration-300",
                expanded ? "h-[860px]" : "h-[560px] sm:h-[640px]"
              )}
            />
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
