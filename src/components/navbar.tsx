"use client";

import { useAgentPlayground } from "@/components/agent-playground";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { MessageSquare, MousePointer2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const dockSections = [
  { id: "hero", label: "Home", href: "#" },
  { id: "projects", label: "Works", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "achievements", label: "Honors", href: "#achievements" },
  { id: "resume", label: "Resume", href: "#resume" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [activeDock, setActiveDock] = useState<string>("hero");
  const { resolvedTheme, setTheme } = useTheme();
  const { agentsActive, stopAgents, tool, setTool } = useAgentPlayground();

  // Keyboard shortcut [D] to toggle dark mode
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resolvedTheme, setTheme]);

  // Smooth scroll-synced active section indicator for the Floating Dock
  useEffect(() => {
    const ids = dockSections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveDock(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Quentin Brivet-style Top-Right Minimal Theme Toggle (No Top Navbar) */}
      <div className="fixed right-5 top-5 z-40">
        <ModeToggle className="size-9 rounded-xl border border-border/80 bg-card/90 text-foreground shadow-sm backdrop-blur-md hover:bg-card" />
      </div>

      {/* Quentin Brivet-style Always-Dark Floating Bottom Dock */}
      <aside
        aria-label="Navigation Dock"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-2 px-4"
      >
        <AnimatePresence>
          {agentsActive ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#9747ff]/50 bg-[#1e1b29]/95 px-3.5 py-1.5 text-xs text-white shadow-xl backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-[#b088ff] animate-pulse" />
              <span className="font-medium">The agents are cooking...</span>
              <button
                type="button"
                onClick={stopAgents}
                className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold hover:bg-white/25 cursor-pointer"
              >
                Stop (Esc)
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <nav className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-white/10 bg-[#2c2c2c] p-1 text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          {/* Section Switcher with Sliding White Pill */}
          <div className="flex items-center gap-0.5">
            {dockSections.map((section) => {
              const isActive = activeDock === section.id;
              return (
                <a
                  key={section.id}
                  href={section.href}
                  onClick={() => setActiveDock(section.id)}
                  className={cn(
                    "relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive ? "text-[#0d0d0d]" : "text-[#a6a6a6] hover:text-white"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="dock-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{section.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mx-1 h-5 w-px bg-[#3a3a3a]" />

          {/* Figma-style Pointer (V) & Comment (C) Tool Switcher */}
          <div className="flex items-center gap-0.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Pointer tool (V)"
                  onClick={() => setTool("pointer")}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-xl transition-colors cursor-pointer",
                    tool === "pointer"
                      ? "bg-[#3d8be8] text-white"
                      : "text-[#a6a6a6] hover:bg-[#3a3a3a] hover:text-white"
                  )}
                >
                  <MousePointer2 className="size-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={10} className="rounded-lg text-xs font-medium">
                Pointer (V)
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Comment tool (C)"
                  onClick={() => setTool(tool === "comment" ? "pointer" : "comment")}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-xl transition-colors cursor-pointer",
                    tool === "comment"
                      ? "bg-[#3d8be8] text-white"
                      : "text-[#a6a6a6] hover:bg-[#3a3a3a] hover:text-white"
                  )}
                >
                  <MessageSquare className="size-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={10} className="rounded-lg text-xs font-medium">
                Comment anywhere (C)
              </TooltipContent>
            </Tooltip>
          </div>
        </nav>
      </aside>
    </>
  );
}
