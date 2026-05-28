import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ARCHIVO as archivo, ARCHIVO_BLACK as archivoBlack } from "./fonts";
import { BUDGET, COLORS } from "./theme";
import { AnimatedNumber } from "./components/AnimatedNumber";
import { BudgetBar } from "./components/BudgetBar";
import { BudgetRow } from "./components/BudgetRow";

// Voiceover-aligned beats (frames @ 30fps). Tweak these to match YOUR recording.
const ROW_STARTS = [120, 240, 330]; // 4s / 8s / 11s
const BREAKEVEN = 420; // 14s
const BRANDVALUE = 470; // ~15.7s

const StatBlock: React.FC<{ delay: number; big: React.ReactNode; label: string; accent?: boolean }> = ({
  delay,
  big,
  label,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 18 });
  const y = interpolate(enter, [0, 1], [24, 0]);
  return (
    <div style={{ opacity: enter, transform: `translateY(${y}px)`, textAlign: "center" }}>
      <div
        style={{
          fontFamily: archivoBlack,
          fontSize: 60,
          color: accent ? COLORS.red : COLORS.white,
          letterSpacing: 1,
        }}
      >
        {big}
      </div>
      <div style={{ fontFamily: archivo, fontSize: 22, color: COLORS.muted, letterSpacing: 5, marginTop: 8 }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
};

export const Scene4Budget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header fade + slight rise
  const headIn = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* subtle red glow top-left to echo the "Go Wild" energy */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 700px at 18% 0%, rgba(228,0,43,0.10), transparent 60%)`,
        }}
      />

      <AbsoluteFill style={{ padding: "90px 130px", display: "flex", flexDirection: "column" }}>
        {/* Eyebrow */}
        <div
          style={{
            opacity: headIn,
            fontFamily: archivo,
            fontSize: 24,
            color: COLORS.muted,
            letterSpacing: 8,
            marginBottom: 26,
          }}
        >
          0 4 &nbsp;—&nbsp; BUDGET &amp; INVESTMENT ASK
        </div>

        {/* Headline + total */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 28, opacity: headIn }}>
          <div style={{ fontFamily: archivoBlack, fontSize: 150, lineHeight: 0.9, color: COLORS.white }}>
            <AnimatedNumber value={8} delay={12} decimals={0} prefix="€" suffix="M" />
          </div>
          <div style={{ paddingBottom: 22 }}>
            <div style={{ fontFamily: archivoBlack, fontSize: 40, color: COLORS.red, letterSpacing: 1 }}>TOTAL ASK</div>
            <div style={{ fontFamily: archivo, fontSize: 26, color: COLORS.ink, letterSpacing: 4 }}>OVER 18 MONTHS</div>
          </div>
        </div>

        {/* Proportional budget bar */}
        <div style={{ marginTop: 40, marginBottom: 48 }}>
          <BudgetBar segmentStarts={ROW_STARTS} />
        </div>

        {/* Three buckets */}
        <div style={{ flex: 1 }}>
          {BUDGET.map((b, i) => (
            <BudgetRow key={b.label} {...b} delay={ROW_STARTS[i]} />
          ))}
        </div>

        {/* Closing stats */}
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", paddingTop: 24 }}>
          <StatBlock delay={BREAKEVEN} big="24 MONTHS" label="Break-even" />
          <div style={{ width: 1, height: 90, background: COLORS.line }} />
          <StatBlock
            delay={BRANDVALUE}
            accent
            big={<AnimatedNumber value={20} delay={BRANDVALUE} decimals={0} prefix="+€" suffix="M" />}
            label="Brand value · Year 3"
          />
        </div>
      </AbsoluteFill>

      {/*
        YOUR VOICEOVER GOES HERE (required by the brief — penalizes fully-AI videos).
        1. Record the Scene 4 lines, save as public/voiceover.mp3
        2. Uncomment the two lines below.
        3. Adjust ROW_STARTS / BREAKEVEN / BRANDVALUE above to match your pacing.

        <Audio src={staticFile("voiceover.mp3")} />
        <Audio src={staticFile("music.mp3")} volume={0.12} />

        (import { Audio, staticFile } from "remotion" at the top to enable.)
      */}
    </AbsoluteFill>
  );
};
