import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";

/** Section eyebrow, e.g. "0 1 — CONTEXT", with a growing red rule. */
export const Kicker: React.FC<{ index: string; label: string; delay?: number; color?: string }> = ({
  index,
  label,
  delay = 0,
  color = COLORS.red,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 16 });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: e }}>
      <div style={{ width: 46 * e, height: 4, background: color }} />
      <div style={{ fontFamily: ARCHIVO, fontSize: 22, letterSpacing: 8, color: COLORS.muted }}>
        {index}&nbsp;&nbsp;{label.toUpperCase()}
      </div>
    </div>
  );
};

type Token = string | { t: string; red?: boolean };

/** Big kinetic headline: each word rises + fades behind a mask, staggered. */
export const Headline: React.FC<{
  tokens: Token[];
  delay?: number;
  size?: number;
  stagger?: number;
  lineHeight?: number;
  color?: string;
}> = ({ tokens, delay = 0, size = 96, stagger = 4, lineHeight = 0.98, color = COLORS.white }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: `0 ${size * 0.26}px`,
        fontFamily: ARCHIVO_BLACK,
        fontSize: size,
        lineHeight,
        letterSpacing: -1,
      }}
    >
      {tokens.map((tok, i) => {
        const text = typeof tok === "string" ? tok : tok.t;
        const red = typeof tok === "object" && tok.red;
        const start = delay + i * stagger;
        const e = spring({ frame: frame - start, fps, config: { damping: 200, mass: 0.7 }, durationInFrames: 22 });
        const y = interpolate(e, [0, 1], [size * 0.6, 0]);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: size * 0.08 }}>
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${y}px)`,
                opacity: e,
                color: red ? COLORS.red : color,
              }}
            >
              {text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Smaller supporting line that fades + rises as one block. */
export const SubLine: React.FC<{ children: React.ReactNode; delay?: number; size?: number; color?: string; tracking?: number }> = ({
  children,
  delay = 0,
  size = 30,
  color = COLORS.muted,
  tracking = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 20 });
  const y = interpolate(e, [0, 1], [18, 0]);
  return (
    <div style={{ fontFamily: ARCHIVO, fontSize: size, color, letterSpacing: tracking, opacity: e, transform: `translateY(${y}px)` }}>
      {children}
    </div>
  );
};
