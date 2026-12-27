"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Bot, Cpu, ShieldCheck, Terminal, Trophy } from "lucide-react";
import { useEffect } from "react";

const floatingItems = [
  {
    id: "ai-core",
    label: "Agents",
    icon: Bot,
    gradient: "from-[#9747ff]/90 to-[#5f2eea]/90",
    glow: "shadow-[#9747ff]/30",
    position: "left-0 top-6 md:-left-4 md:top-8",
    delay: 0,
    depth: 18,
    rotate: -8,
  },
  {
    id: "secfoo",
    label: "1st Prize",
    icon: Trophy,
    gradient: "from-amber-400/90 to-orange-500/90",
    glow: "shadow-amber-500/30",
    position: "right-0 top-4 md:-right-4 md:top-6",
    delay: 0.6,
    depth: -22,
    rotate: 8,
  },
  {
    id: "security",
    label: "0-Exec",
    icon: ShieldCheck,
    gradient: "from-emerald-400/90 to-teal-600/90",
    glow: "shadow-emerald-500/30",
    position: "left-2 bottom-28 md:left-4 md:bottom-36",
    delay: 1.2,
    depth: -15,
    rotate: 6,
  },
  {
    id: "terminal",
    label: "Systems",
    icon: Terminal,
    gradient: "from-[#5fc3ff]/90 to-[#1279ff]/90",
    glow: "shadow-[#1279ff]/35",
    position: "right-2 bottom-28 md:right-4 md:bottom-36",
    delay: 1.8,
    depth: 20,
    rotate: -6,
  },
  {
    id: "ml",
    label: "CQR ML",
    icon: Cpu,
    gradient: "from-pink-500/90 to-rose-500/90",
    glow: "shadow-pink-500/30",
    position: "left-1/2 -translate-x-1/2 -top-2 hidden lg:flex",
    delay: 0.9,
    depth: 12,
    rotate: 4,
  },
];

function FloatingTile({
  item,
  smoothX,
  smoothY,
}: {
  item: (typeof floatingItems)[number];
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const Icon = item.icon;
  const x = useTransform(smoothX, [-1, 1], [-item.depth, item.depth]);
  const y = useTransform(smoothY, [-1, 1], [-item.depth, item.depth]);

  return (
    <motion.div
      style={{ x, y }}
      className={`pointer-events-none absolute hidden sm:flex ${item.position} z-0`}
      aria-hidden
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [item.rotate, item.rotate + 3, item.rotate],
        }}
        transition={{
          duration: 5 + item.delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay: item.delay,
        }}
        className={`flex flex-col items-center gap-1 rounded-2xl border border-white/25 bg-gradient-to-br ${item.gradient} p-3 text-white shadow-xl ${item.glow} backdrop-blur-md`}
      >
        <Icon className="size-5 drop-shadow-xs" />
        <span className="font-mono text-[9px] font-bold tracking-wider uppercase opacity-95">
          {item.label}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function HeroFloatingObjects() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {floatingItems.map((item) => (
        <FloatingTile
          key={item.id}
          item={item}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}
    </>
  );
}
