"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { SanjaiLogo } from "@/components/sanjai-logo";
import { Icons } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { cn } from "@/lib/utils";
import { Mail, Menu, X } from "lucide-react";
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

const dockSections = [
  { id: "home", label: "Home", href: "#" },
  { id: "works", label: "Works", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "honors", label: "Honors", href: "#achievements" },
] as const;

const dockSocials = [
  {
    label: "GitHub",
    icon: Icons.github,
    href: sanjaiProfile.github,
    external: true,
  },
  {
    label: "LinkedIn",
    icon: Icons.linkedin,
    href: sanjaiProfile.linkedin,
    external: true,
  },
  {
    label: "Email",
    icon: Mail,
    href: `mailto:${sanjaiProfile.email}`,
    external: false,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeDock, setActiveDock] = useState<string>("home");
  const { resolvedTheme, setTheme } = useTheme();

  // Keyboard shortcut [D] to toggle dark mode (Quentin Brivet-inspired)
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
      {/* Minimalist Top Bar */}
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

      {/* Quentin Brivet-inspired Always-Dark Floating Bottom Dock */}
      <aside
        aria-label="Quick Navigation Dock"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
      >
        <div className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-white/10 bg-[#2c2c2c] p-1.5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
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

          {/* Social Quick Links */}
          <div className="hidden items-center gap-0.5 sm:flex">
            {dockSocials.map((item) => {
              const Icon = item.icon;
              return (
                <Tooltip key={item.label}>
                  <TooltipTrigger asChild>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className="flex size-8 items-center justify-center rounded-xl text-[#a6a6a6] transition-colors hover:bg-[#3a3a3a] hover:text-white"
                    >
                      <Icon className="size-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top" sideOffset={10} className="rounded-lg text-xs font-medium">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex size-8 items-center justify-center rounded-xl bg-[#3d8be8] text-white transition-colors hover:bg-[#4c9bff]">
                <ModeToggle className="size-full rounded-xl border-0 bg-transparent text-white hover:bg-transparent hover:text-white" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={10} className="rounded-lg text-xs font-medium">
              Toggle Theme (D)
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </>
  );
}
