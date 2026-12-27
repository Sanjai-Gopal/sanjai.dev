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
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const dockRoutes = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Works" },
  { href: "/about", label: "About" },
  { href: "/honors", label: "Honors" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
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

  return (
    <>
      {/* Top-Right Minimal Theme Toggle */}
      <div className="fixed right-5 top-5 z-40">
        <ModeToggle className="size-9 rounded-xl border border-border/80 bg-card/90 text-foreground shadow-sm backdrop-blur-md hover:bg-card" />
      </div>

      {/* Always-Dark Floating Bottom Dock with Multi-Page Routing */}
      <aside
        aria-label="Navigation Dock"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-2 px-3"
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
          <div className="flex items-center gap-0.5">
            {dockRoutes.map((route) => {
              const isActive = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "relative rounded-xl px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium transition-colors",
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
                  <span className="relative z-10">{route.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mx-0.5 hidden h-5 w-px bg-[#3a3a3a] sm:block" />

          {/* Pointer (V) & Comment (C) Tool Switcher */}
          <div className="hidden items-center gap-0.5 sm:flex">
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
