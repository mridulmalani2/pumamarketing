import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";

/** Standard scene padding container. */
export const SceneFrame: React.FC<{ children: React.ReactNode; pad?: number }> = ({ children, pad = 120 }) => (
  <AbsoluteFill style={{ padding: pad, display: "flex", flexDirection: "column" }}>{children}</AbsoluteFill>
);

/** Puma-style wordmark lockup (type-based; swap for the licensed logo for final delivery). */
export const Wordmark: React.FC<{ delay?: number; size?: number; tagline?: boolean }> = ({
  delay = 0,
  size = 150,
  tagline = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 26 });
  const letters = "PUMA".split("");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div style={{ display: "flex", gap: size * 0.04 }}>
        {letters.map((l, i) => {
          const le = spring({ frame: frame - delay - i * 3, fps, config: { damping: 200 }, durationInFrames: 24 });
          return (
            <span
              key={i}
              style={{
                fontFamily: ARCHIVO_BLACK,
                fontSize: size,
                color: COLORS.white,
                opacity: le,
                transform: `translateY(${interpolate(le, [0, 1], [40, 0])}px)`,
                letterSpacing: -2,
              }}
            >
              {l}
            </span>
          );
        })}
      </div>
      {tagline && (
        <div
          style={{
            fontFamily: ARCHIVO,
            fontSize: size * 0.16,
            letterSpacing: size * 0.04,
            color: COLORS.red,
            opacity: interpolate(frame, [delay + 18, delay + 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          FOREVER FASTER · FOREVER BETTER · FOREVER WILDER
        </div>
      )}
    </div>
  );
};
