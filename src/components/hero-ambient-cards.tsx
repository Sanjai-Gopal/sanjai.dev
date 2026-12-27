"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ShieldCheck, Sparkles, Terminal, Trophy } from "lucide-react";
import { useEffect } from "react";

const artifacts = [
  {
    id: "attestation",
    position: "left-0 top-12",
    depth: 16,
    rotate: -4,
    delay: 0,
    content: (
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
          <ShieldCheck className="size-4" />
        </span>
        <div className="text-left">
          <p className="text-[11px] font-semibold text-foreground">WeightGuard</p>
          <p className="font-mono text-[10px] text-muted-foreground">ECDSA P-256 · 0-Exec</p>
        </div>
      </div>
    ),
  },
  {
    id: "secfoo",
    position: "right-0 top-10",
    depth: -18,
    rotate: 4,
    delay: 0.7,
    content: (
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
          <Trophy className="size-4" />
        </span>
        <div className="text-left">
          <p className="text-[11px] font-semibold text-foreground">1st Prize · Secfoo</p>
          <p className="font-mono text-[10px] text-muted-foreground">Kolkata 1.0 Finalist</p>
        </div>
      </div>
    ),
  },
  {
    id: "cqr",
    position: "left-4 bottom-44",
    depth: -14,
    rotate: 3,
    delay: 1.3,
    content: (
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-[#9747ff]/15 text-[#9747ff] dark:text-[#b088ff]">
          <Sparkles className="size-4" />
        </span>
        <div className="text-left">
          <p className="text-[11px] font-semibold text-foreground">EnCode 2027</p>
          <p className="font-mono text-[10px] text-muted-foreground">CQR 80% CI · +38.4%</p>
        </div>
      </div>
    ),
  },
  {
    id: "systems",
    position: "right-4 bottom-44",
    depth: 18,
    rotate: -3,
    delay: 1.9,
    content: (
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-[#3d8be8]/15 text-[#3d8be8]">
          <Terminal className="size-4" />
        </span>
        <div className="text-left">
          <p className="text-[11px] font-semibold text-foreground">HarvestAI</p>
          <p className="font-mono text-[10px] text-muted-foreground">FastAPI · E2E ✓</p>
        </div>
      </div>
    ),
  },
];

function AmbientCard({
  item,
  smoothX,
  smoothY,
}: {
  item: (typeof artifacts)[number];
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smoothX, [-1, 1], [-item.depth, item.depth]);
  const y = useTransform(smoothY, [-1, 1], [-item.depth, item.depth]);

  return (
    <motion.div
      style={{ x, y }}
      className={`pointer-events-none absolute hidden lg:flex ${item.position} z-0`}
      aria-hidden
    >
      <motion.div
        animate={{
          y: [0, -8, 0],
          rotate: [item.rotate, item.rotate + 1.5, item.rotate],
        }}
        transition={{
          duration: 6 + item.delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay: item.delay,
        }}
        className="rounded-2xl border border-border/80 bg-card/75 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        {item.content}
      </motion.div>
    </motion.div>
  );
}

export function HeroAmbientCards() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {artifacts.map((item) => (
        <AmbientCard
          key={item.id}
          item={item}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}
    </>
  );
}
