"use client";

import { MessageSquare, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type CanvasTool = "pointer" | "comment";

interface CommentPin {
  id: string;
  x: number;
  y: number;
  text: string;
}

interface AgentPlaygroundContextValue {
  agentsActive: boolean;
  toggleAgents: () => void;
  stopAgents: () => void;
  tool: CanvasTool;
  setTool: (tool: CanvasTool) => void;
}

const AgentPlaygroundContext = createContext<AgentPlaygroundContextValue | null>(null);

export function useAgentPlayground() {
  const ctx = useContext(AgentPlaygroundContext);
  if (!ctx) {
    throw new Error("useAgentPlayground must be used inside AgentPlaygroundProvider");
  }
  return ctx;
}

const AGENTS = [
  {
    name: "WeightGuard",
    color: "#9747ff",
    badge: "Auditing .safetensors",
    waypoints: [
      { x: 18, y: 24 },
      { x: 68, y: 36 },
      { x: 42, y: 68 },
      { x: 22, y: 45 },
    ],
    duration: 14,
  },
  {
    name: "TrendScout",
    color: "#ff24bd",
    badge: "Size 22 · -0.03em",
    waypoints: [
      { x: 76, y: 22 },
      { x: 30, y: 52 },
      { x: 72, y: 74 },
      { x: 58, y: 28 },
    ],
    duration: 16,
  },
  {
    name: "KnapsackBot",
    color: "#14ae5c",
    badge: "ROI +38.4%",
    waypoints: [
      { x: 28, y: 72 },
      { x: 78, y: 58 },
      { x: 48, y: 22 },
      { x: 64, y: 78 },
    ],
    duration: 15,
  },
  {
    name: "SecfooAgent",
    color: "#0fa9e8",
    badge: "SARIF 2.1.0 ✓",
    waypoints: [
      { x: 62, y: 44 },
      { x: 20, y: 64 },
      { x: 52, y: 30 },
      { x: 82, y: 40 },
    ],
    duration: 13,
  },
  {
    name: "HarvestSync",
    color: "#ffa629",
    badge: "⌘D · Frame 2026",
    waypoints: [
      { x: 44, y: 48 },
      { x: 74, y: 28 },
      { x: 24, y: 34 },
      { x: 50, y: 76 },
    ],
    duration: 17,
  },
];

export function AgentPlaygroundProvider({ children }: { children: React.ReactNode }) {
  const [agentsActive, setAgentsActive] = useState(false);
  const [tool, setTool] = useState<CanvasTool>("pointer");
  const [pins, setPins] = useState<CommentPin[]>([]);
  const [draftPin, setDraftPin] = useState<{ x: number; y: number } | null>(null);
  const [draftText, setDraftText] = useState("");

  const toggleAgents = useCallback(() => setAgentsActive((prev) => !prev), []);
  const stopAgents = useCallback(() => setAgentsActive(false), []);

  // Keyboard shortcuts: [V] Pointer, [C] Comment, [Escape] Reset
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        if (e.key === "Escape") {
          setDraftPin(null);
          setTool("pointer");
        }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "v") {
        setTool("pointer");
        setDraftPin(null);
      } else if (key === "c") {
        setTool((prev) => (prev === "comment" ? "pointer" : "comment"));
      } else if (key === "escape") {
        setTool("pointer");
        setDraftPin(null);
        setAgentsActive(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Handle canvas click when Comment tool is active
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tool !== "comment") return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, textarea, [data-comment-ui]")) return;
    setDraftPin({ x: e.pageX, y: e.pageY });
    setDraftText("");
  };

  const savePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftPin || !draftText.trim()) return;
    setPins((prev) => [
      ...prev,
      { id: `${Date.now()}`, x: draftPin.x, y: draftPin.y, text: draftText.trim() },
    ]);
    setDraftPin(null);
    setDraftText("");
    setTool("pointer");
  };

  return (
    <AgentPlaygroundContext.Provider
      value={{ agentsActive, toggleAgents, stopAgents, tool, setTool }}
    >
      <div
        onClick={handleCanvasClick}
        className={tool === "comment" ? "cursor-crosshair" : undefined}
      >
        {children}

        {/* Saved Canvas Comment Pins */}
        {pins.map((pin) => (
          <motion.div
            key={pin.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ left: pin.x, top: pin.y }}
            data-comment-ui
            className="absolute z-50 -translate-x-1/2 -translate-y-full"
          >
            <div className="group relative flex items-center gap-2 rounded-2xl rounded-bl-xs border border-[#3d8be8]/40 bg-card px-3 py-2 text-xs shadow-xl">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#3d8be8] text-[10px] font-bold text-white">
                <MessageSquare className="size-3" />
              </span>
              <span className="max-w-[200px] text-foreground">{pin.text}</span>
              <button
                type="button"
                aria-label="Remove comment"
                onClick={() => setPins((prev) => prev.filter((p) => p.id !== pin.id))}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </motion.div>
        ))}

        {/* Draft Comment Pin Input */}
        <AnimatePresence>
          {draftPin ? (
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={savePin}
              style={{ left: draftPin.x, top: draftPin.y }}
              data-comment-ui
              className="absolute z-50 -translate-x-1/2 -translate-y-full flex items-center gap-1.5 rounded-2xl rounded-bl-xs border border-[#3d8be8] bg-card p-1.5 shadow-2xl"
            >
              <input
                autoFocus
                type="text"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Drop a note on the canvas..."
                className="w-48 bg-transparent px-2 py-1 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#3d8be8] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1f8bff]"
              >
                Pin
              </button>
              <button
                type="button"
                aria-label="Cancel"
                onClick={() => setDraftPin(null)}
                className="rounded-lg p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </motion.form>
          ) : null}
        </AnimatePresence>

        {/* Multiplayer AI Agents Overlay ("Let the agents work unsupervised") */}
        <AnimatePresence>
          {agentsActive ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
              aria-hidden
            >
              {AGENTS.map((agent) => (
                <motion.div
                  key={agent.name}
                  className="absolute"
                  initial={{
                    left: `${agent.waypoints[0].x}vw`,
                    top: `${agent.waypoints[0].y}vh`,
                  }}
                  animate={{
                    left: agent.waypoints.map((p) => `${p.x}vw`),
                    top: agent.waypoints.map((p) => `${p.y}vh`),
                  }}
                  transition={{
                    duration: agent.duration,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                >
                  {/* Figma Multiplayer Cursor SVG */}
                  <svg
                    width="18"
                    height="20"
                    viewBox="0 0 18 20"
                    fill="none"
                    className="drop-shadow-md"
                  >
                    <path
                      d="M1.5 1.5L7.2 17.8L9.8 11.2L16.5 8.8L1.5 1.5Z"
                      fill={agent.color}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Agent Name & Live Action Tag */}
                  <div
                    className="ml-3 -mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white shadow-lg"
                    style={{ backgroundColor: agent.color }}
                  >
                    <span className="font-semibold">{agent.name}</span>
                    <span className="opacity-80 font-mono text-[10px]">
                      · {agent.badge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </AgentPlaygroundContext.Provider>
  );
}
