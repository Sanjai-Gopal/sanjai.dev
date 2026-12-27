"use client";

import { useAgentPlayground } from "@/components/agent-playground";
import { ModeToggle } from "@/components/mode-toggle";
import { SanjaiLogo } from "@/components/sanjai-logo";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { Menu, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Freelancing", href: "#freelancing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { agentsActive, stopAgents } = useAgentPlayground();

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
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href={sanjaiProfile.url}
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setOpen(false)}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-xs">
              <SanjaiLogo className="size-4.5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              Sanjai
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ModeToggle className="size-9 rounded-xl border border-border bg-card text-foreground" />
            <a
              href="#contact"
              className="btn-glossy-blue inline-flex h-9 items-center justify-center rounded-full px-4 text-xs sm:text-sm font-semibold"
            >
              Hire Me
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex size-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-4 py-3">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Subtle floating pill ONLY when unsupervised agents mode is active */}
      <AnimatePresence>
        {agentsActive ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#9747ff]/50 bg-[#1e1b29]/95 px-4 py-2 text-xs text-white shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="size-3.5 text-[#b088ff] animate-pulse" />
            <span className="font-medium">The agents are cooking...</span>
            <button
              type="button"
              onClick={stopAgents}
              className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold hover:bg-white/25 cursor-pointer"
            >
              Stop (Esc)
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
