// ============================================================================
// Puma France — Video Pitch · Design System
// "Go Wild" brand language: near-black canvas, Puma red, heavy wide-tracked type.
// ============================================================================
export const FPS = 30;

export const COLORS = {
  bg: "#080808",
  bgSoft: "#141414",
  bgCard: "#161616",
  white: "#FFFFFF",
  ink: "#F2F2F2",
  muted: "#8A8A8A",
  faint: "#5A5A5A",
  line: "#262626",
  red: "#E4002B", // Puma red
  redDeep: "#9E0020",
  green: "#39B54A", // sustainability accent (used sparingly)
} as const;

// ---- Scene timing (frames @ 30fps). On-screen lengths; transitions overlap them.
export const TRANSITION = 18;
export const SCENES = {
  s1: 750, // The Problem      (~25s)
  s2: 1350, // The Initiative   (~45s)
  s3: 1650, // The Benefits     (~55s)
  s4: 600, //  Budget Ask       (20s)
  s5: 480, //  Closing          (~16s)
} as const;

// ---- Scene 4 budget (sum = 8M€) — single source of truth for bar + rows + total.
export const BUDGET = [
  { label: "Drop & Collection", note: "Production · distribution · marketing", value: 3.5, color: COLORS.red },
  { label: "Run Club & Community", note: "App · events · partnerships", value: 2.5, color: COLORS.white },
  { label: "Take-Back & Sustainability", note: "Logistics · repair workshop · comms", value: 2.0, color: COLORS.muted },
] as const;
export const TOTAL = BUDGET.reduce((s, b) => s + b.value, 0); // 8.0
