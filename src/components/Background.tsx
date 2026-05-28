import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { noise2D } from "@remotion/noise";
import { COLORS } from "../theme";

/** Animated mesh-gradient canvas with a slow drifting Puma-red glow + film grain. */
export const Background: React.FC<{
  intensity?: number; // 0..1 strength of the red glow
  accent?: string;
  drift?: boolean;
}> = ({ intensity = 0.16, accent = COLORS.red, drift = true }) => {
  const frame = useCurrentFrame();
  const t = drift ? frame : 0;

  // two glow blobs drift on a noise field
  const x1 = 20 + noise2D("x1", t * 0.004, 0) * 18;
  const y1 = 8 + noise2D("y1", t * 0.004, 1) * 18;
  const x2 = 80 + noise2D("x2", t * 0.003, 2) * 16;
  const y2 = 90 + noise2D("y2", t * 0.003, 3) * 16;

  const hexA = `${accent}${Math.round(intensity * 255).toString(16).padStart(2, "0")}`;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 55% at ${x1}% ${y1}%, ${hexA}, transparent 60%),
                       radial-gradient(55% 50% at ${x2}% ${y2}%, ${accent}14, transparent 60%)`,
        }}
      />
      {/* vignette */}
      <AbsoluteFill
        style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(0,0,0,0.65))" }}
      />
      <Grain />
    </AbsoluteFill>
  );
};

// One static fractal-noise tile, rasterized once and reused for every frame
// (re-seeding per frame makes feTurbulence re-rasterize and tanks render speed).
const GRAIN_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='7'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>";

/** Subtle film grain via a tiled, cached SVG fractal-noise data URI. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")`,
        opacity,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    />
  );
};

/** Thin animated horizontal "scan" line sweep — small premium detail. */
export const Sheen: React.FC<{ at: number; duration?: number }> = ({ at, duration = 24 }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [at, at + duration], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(105deg, transparent ${x - 12}%, rgba(255,255,255,0.06) ${x}%, transparent ${x + 12}%)`,
        pointerEvents: "none",
      }}
    />
  );
};
