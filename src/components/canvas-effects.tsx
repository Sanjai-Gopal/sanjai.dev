"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

export function CanvasEffects() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 28 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    }
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(61, 139, 232, 0.065), transparent 75%)`;
  const gridMask = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, black 0%, transparent 80%)`;

  return (
    <>
      {/* Soft ambient cursor spotlight */}
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      />
      {/* Precision architectural dot-grid revealed only under the cursor */}
      <motion.div
        aria-hidden
        style={{
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(61, 139, 232, 0.35) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
        className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      />
    </>
  );
}
