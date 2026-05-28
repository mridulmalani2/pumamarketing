import { spring, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";
import { AnimatedNumber } from "./AnimatedNumber";

/** A big count-up stat with caption — the workhorse of the benefits scene. */
export const StatBig: React.FC<{
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  delay?: number;
  size?: number;
  accent?: boolean;
}> = ({ value, decimals = 0, prefix = "", suffix = "", label, delay = 0, size = 110, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 18 });
  const y = interpolate(e, [0, 1], [26, 0]);
  return (
    <div style={{ opacity: e, transform: `translateY(${y}px)` }}>
      <div style={{ fontFamily: ARCHIVO_BLACK, fontSize: size, lineHeight: 0.9, color: accent ? COLORS.red : COLORS.white }}>
        <AnimatedNumber value={value} delay={delay + 3} decimals={decimals} prefix={prefix} suffix={suffix} />
      </div>
      <div style={{ fontFamily: ARCHIVO, fontSize: 22, letterSpacing: 4, color: COLORS.muted, marginTop: 10 }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
};

/** Animated progress ring showing a "from → to" jump (e.g. DTC 27% → 50%). */
export const Ring: React.FC<{
  to: number; // 0..100
  from?: number;
  label: string;
  delay?: number;
  size?: number;
  color?: string;
}> = ({ to, from = 0, label, delay = 0, size = 240, color = COLORS.red }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = size / 2 - 16;
  const circ = 2 * Math.PI * r;
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 30 });
  const pct = interpolate(e, [0, 1], [from, to]);
  const dash = (pct / 100) * circ;
  return (
    <div style={{ width: size, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={COLORS.line} strokeWidth={14} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
      </svg>
      <div style={{ position: "absolute", top: size / 2 - 44, width: size, textAlign: "center" }}>
        <div style={{ fontFamily: ARCHIVO_BLACK, fontSize: 52, color: COLORS.white }}>{Math.round(pct)}%</div>
      </div>
      <div style={{ fontFamily: ARCHIVO, fontSize: 20, letterSpacing: 3, color: COLORS.muted, textAlign: "center" }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
};

/** Two-bar comparison (e.g. Puma today vs goal), bars grow from baseline. */
export const CompareBars: React.FC<{
  a: { label: string; value: number; color?: string };
  b: { label: string; value: number; color?: string };
  max: number;
  unit?: string;
  delay?: number;
  height?: number;
}> = ({ a, b, max, unit = "", delay = 0, height = 320 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bar = (v: number, d: number) => {
    const e = spring({ frame: frame - delay - d, fps, config: { damping: 200 }, durationInFrames: 26 });
    return (v / max) * height * e;
  };
  const Col: React.FC<{ x: typeof a; d: number; def: string }> = ({ x, d, def }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ fontFamily: ARCHIVO_BLACK, fontSize: 40, color: COLORS.white }}>
        <AnimatedNumber value={x.value} delay={delay + d + 3} decimals={0} suffix={unit} />
      </div>
      <div style={{ width: 120, height, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: "100%", height: bar(x.value, d), background: x.color ?? def, borderRadius: 8 }} />
      </div>
      <div style={{ fontFamily: ARCHIVO, fontSize: 20, letterSpacing: 2, color: COLORS.muted, textAlign: "center", maxWidth: 160 }}>
        {x.label.toUpperCase()}
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", gap: 70, alignItems: "flex-end" }}>
      <Col x={a} d={0} def={COLORS.faint} />
      <Col x={b} d={6} def={COLORS.red} />
    </div>
  );
};
