// Puma "Go Wild" brand language — black/white + Puma red, heavy wide-tracked type.
export const FPS = 30;
export const DURATION_IN_FRAMES = 20 * FPS; // 600 frames = 20 seconds

export const COLORS = {
  bg: "#0A0A0A",
  bgSoft: "#141414",
  white: "#FFFFFF",
  ink: "#F5F5F5",
  muted: "#8A8A8A",
  line: "#2A2A2A",
  red: "#E4002B", // Puma red
};

// The three investment buckets (sum = 8M€) plus closing stats — single source of truth.
export const BUDGET = [
  { label: "Drop & Collection", note: "Production · distribution · marketing", value: 3.5, color: COLORS.red },
  { label: "Run Club & Community", note: "App · events · partnerships", value: 2.5, color: COLORS.white },
  { label: "Take-Back & Sustainability", note: "Logistics · repair workshop · comms", value: 2.0, color: COLORS.muted },
] as const;

export const TOTAL = BUDGET.reduce((s, b) => s + b.value, 0); // 8.0
