"use client";

import { useAgentPlayground } from "@/components/agent-playground";
import { Icons } from "@/components/icons";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { Globe, Mail } from "lucide-react";

const footerLinks = [
  {
    label: "GitHub",
    href: sanjaiProfile.github,
    icon: Icons.github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: sanjaiProfile.linkedin,
    icon: Icons.linkedin,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${sanjaiProfile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Website",
    href: sanjaiProfile.url,
    icon: Globe,
    external: true,
  },
];

export function Footer() {
  const { agentsActive, toggleAgents } = useAgentPlayground();

  return (
    <footer className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 pt-8 pb-28">
      {/* Figma Component Frame (Quentin Brivet-inspired) */}
      <div className="relative rounded-sm border border-[#9747ff]/60 dark:border-[#b088ff]/50 px-6 py-10 text-center">
        {/* Top-left Figma Frame label */}
        <span className="absolute -top-6 left-0 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#9747ff] dark:text-[#b088ff]">
          <span>◇</span>
          <span>Frame 2026 · Sanjai</span>
        </span>

        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-foreground">
            Designed &amp; Engineered by Sanjai
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground">
            AI &amp; Full-Stack Systems Engineer · SKCET (9.0 CGPA) · heysanjai.cv
          </p>
        </div>

        {/* Circular Social Buttons centered directly on the bottom purple border line */}
        <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3">
          {footerLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9747ff] hover:text-[#9747ff] dark:hover:border-[#b088ff] dark:hover:text-[#b088ff]"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Sanjai</span>
        <span>·</span>
        <button
          type="button"
          onClick={toggleAgents}
          className="cursor-pointer underline decoration-dotted underline-offset-4 transition-colors hover:text-[#9747ff] dark:hover:text-[#b088ff]"
        >
          {agentsActive
            ? "Stop unsupervised agents"
            : "Let the agents work unsupervised"}
        </button>
        <span>·</span>
        <a
          href={sanjaiProfile.resumeUrl}
          download
          className="underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground"
        >
          ATS Resume (PDF)
        </a>
      </div>
    </footer>
  );
}
