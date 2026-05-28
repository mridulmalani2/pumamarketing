import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { AnimatedNumber } from "./AnimatedNumber";

const FONT = ARCHIVO_BLACK;

/**
 * One budget line: color chip + label/note on the left, animated €figure on the right.
 * Slides up + fades in on `delay`.
 */
export const BudgetRow: React.FC<{
  label: string;
  note: string;
  value: number;
  color: string;
  delay: number;
}> = ({ label, note, value, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 18 });
  const y = interpolate(enter, [0, 1], [28, 0]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity: enter,
        transform: `translateY(${y}px)`,
        paddingBottom: 18,
        marginBottom: 18,
        borderBottom: `1px solid ${COLORS.line}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 16, height: 44, background: color, borderRadius: 3 }} />
        <div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 38,
              color: COLORS.ink,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
          <div style={{ fontFamily: ARCHIVO, fontSize: 20, color: COLORS.muted, letterSpacing: 3, marginTop: 4 }}>
            {note.toUpperCase()}
          </div>
        </div>
      </div>
      <AnimatedNumber
        value={value}
        delay={delay + 4}
        prefix="€"
        suffix="M"
        style={{ fontFamily: FONT, fontSize: 56, color: COLORS.white, fontVariantNumeric: "tabular-nums" }}
      />
    </div>
  );
};
