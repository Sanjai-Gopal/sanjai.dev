"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, CheckCircle2, Cpu, Layers, ShieldCheck, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const pipelines = [
  {
    id: "security",
    label: "AI Security",
    project: "WeightGuard Web",
    metric: "0-Exec · ECDSA P-256",
    icon: ShieldCheck,
    accent: "text-emerald-500",
    glow: "border-emerald-500/40 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]",
    steps: [
      { title: "model.safetensors", sub: "8-byte header parse" },
      { title: "Opcode Gate", sub: "Block REDUCE / eval" },
      { title: "ECDSA Sign", sub: "SHA-256 MBOM" },
      { title: "SARIF 2.1.0", sub: "Verified Safe ✓" },
    ],
  },
  {
    id: "agents",
    label: "Multi-Agent ROI",
    project: "Spend It Right (IITG)",
    metric: "CQR 80% CI · +38.4%",
    icon: Cpu,
    accent: "text-[#9747ff] dark:text-[#b088ff]",
    glow: "border-[#9747ff]/45 shadow-[0_0_20px_-6px_rgba(151,71,255,0.45)]",
    steps: [
      { title: "Campaign Brief", sub: "Natural language goal" },
      { title: "Trend Scout", sub: "Log-view momentum" },
      { title: "Influencer CQR", sub: "HistGradientBoosting" },
      { title: "Knapsack Plan", sub: "Marginal ROI ✓" },
    ],
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    project: "HarvestAI Platform",
    metric: "FastAPI · Playwright E2E",
    icon: Layers,
    accent: "text-[#3d8be8]",
    glow: "border-[#3d8be8]/45 shadow-[0_0_20px_-6px_rgba(61,139,232,0.45)]",
    steps: [
      { title: "Surplus Lot", sub: "Farmer publish" },
      { title: "Buyer Match", sub: "Deterministic score" },
      { title: "Alembic Lock", sub: "PostgreSQL + Redis" },
      { title: "E2E Verified", sub: "500kg → 400kg ✓" },
    ],
  },
  {
    id: "honors",
    label: "Competitions",
    project: "Verified Track Record",
    metric: "National & IEEE",
    icon: Trophy,
    accent: "text-amber-500",
    glow: "border-amber-500/45 shadow-[0_0_20px_-6px_rgba(245,158,11,0.45)]",
    steps: [
      { title: "Secfoo", sub: "1st Prize · AppSec" },
      { title: "Founder Kolkata", sub: "1.0 National Finalist" },
      { title: "IEEE GDTQW & BIS", sub: "3rd Prize Winner" },
      { title: "National ML", sub: "Rank 17 (96%) ✓" },
    ],
  },
] as const;

export function HeroPipeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  // Cycle pipeline tabs
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pipelines.length);
      setActiveStep(0);
    }, 4400);
    return () => clearInterval(id);
  }, [paused]);

  // Sequential signal pulse across stages 01 -> 02 -> 03 -> 04
  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1050);
    return () => clearInterval(stepTimer);
  }, [activeIdx]);

  const current = pipelines[activeIdx];
  const Icon = current.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full max-w-3xl rounded-2xl border border-border/80 bg-card/75 p-3.5 sm:p-4 text-left shadow-[0_10px_34px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    >
      {/* Top Bar: Tabs + Live Telemetry Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60">
        <div className="flex flex-wrap items-center gap-1">
          {pipelines.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setActiveStep(0);
                }}
                className={cn(
                  "relative rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="hero-pipeline-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-border bg-secondary shadow-2xs"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <Icon className={cn("size-3.5", current.accent)} />
          <span className="font-semibold text-foreground">{current.project}</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">{current.metric}</span>
        </div>
      </div>

      {/* Animated 4-Stage Pipeline Flow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4"
        >
          {current.steps.map((step, idx) => {
            const isNodeLit = idx === activeStep;
            return (
              <div key={step.title} className="relative flex items-center gap-2">
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={cn(
                    "flex flex-1 flex-col gap-0.5 rounded-xl border bg-background/75 px-3 py-2 transition-all duration-300",
                    isNodeLit ? current.glow : "border-border/70"
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{idx + 1}
                    </span>
                    {idx === current.steps.length - 1 ? (
                      <CheckCircle2 className="size-3 text-emerald-500" />
                    ) : isNodeLit ? (
                      <span className="size-1.5 rounded-full bg-[#3d8be8] animate-ping" />
                    ) : null}
                  </div>
                  <span className="truncate text-xs font-semibold text-foreground">
                    {step.title}
                  </span>
                  <span className="truncate text-[10px] text-muted-foreground">
                    {step.sub}
                  </span>
                </motion.div>
                {idx < current.steps.length - 1 ? (
                  <motion.div
                    animate={{
                      x: isNodeLit ? [0, 3, 0] : 0,
                      opacity: isNodeLit ? 1 : 0.4,
                    }}
                    transition={{ duration: 0.6 }}
                    className="hidden shrink-0 sm:block"
                  >
                    <ArrowRight
                      className={cn(
                        "size-3.5",
                        isNodeLit ? current.accent : "text-muted-foreground/60"
                      )}
                      aria-hidden
                    />
                  </motion.div>
                ) : null}
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
