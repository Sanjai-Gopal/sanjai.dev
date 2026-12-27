"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { motion } from "motion/react";
import { useTheme } from "next-themes";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      title={isDark ? "Switch to light mode (D)" : "Switch to dark mode (D)"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "size-8 shrink-0 cursor-pointer rounded-md text-muted-foreground hover:text-foreground",
        className
      )}
    >
      <motion.span
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
        className="flex items-center justify-center"
      >
        <MoonIcon className="size-[18px] dark:hidden" aria-hidden />
        <SunIcon className="hidden size-[18px] dark:block" aria-hidden />
      </motion.span>
    </Button>
  );
}
