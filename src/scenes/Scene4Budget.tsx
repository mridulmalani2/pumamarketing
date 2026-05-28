import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ARCHIVO as archivo, ARCHIVO_BLACK as archivoBlack } from "../fonts";
import { BUDGET, COLORS } from "../theme";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { BudgetBar } from "../components/BudgetBar";
import { BudgetRow } from "../components/BudgetRow";
import { Background } from "../components/Background";
import { SceneFrame } from "../components/Layout";
import { Kicker } from "../components/Type";

// Voiceover-aligned beats (frames @ 30fps).
const ROW_STARTS = [120, 240, 330];
const BREAKEVEN = 420;
const BRANDVALUE = 470;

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
      <div style={{ fontFamily: archivoBlack, fontSize: 60, color: accent ? COLORS.red : COLORS.white, letterSpacing: 1 }}>{big}</div>
      <div style={{ fontFamily: archivo, fontSize: 22, color: COLORS.muted, letterSpacing: 5, marginTop: 8 }}>{label.toUpperCase()}</div>
    </div>
  );
};

// Scene 4 — Budget & Investment Ask (20s / 600 frames)
export const Scene4Budget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headIn = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <AbsoluteFill>
      <Background intensity={0.12} />
      <SceneFrame pad={0}>
        <AbsoluteFill style={{ padding: "90px 130px", display: "flex", flexDirection: "column" }}>
          <Kicker index="0 4" label="Budget & Investment Ask" delay={4} />

          <div style={{ display: "flex", alignItems: "flex-end", gap: 28, opacity: headIn, marginTop: 30 }}>
            <div style={{ fontFamily: archivoBlack, fontSize: 150, lineHeight: 0.9, color: COLORS.white }}>
              <AnimatedNumber value={8} delay={12} decimals={0} prefix="€" suffix="M" />
            </div>
            <div style={{ paddingBottom: 22 }}>
              <div style={{ fontFamily: archivoBlack, fontSize: 40, color: COLORS.red, letterSpacing: 1 }}>TOTAL ASK</div>
              <div style={{ fontFamily: archivo, fontSize: 26, color: COLORS.ink, letterSpacing: 4 }}>OVER 18 MONTHS</div>
            </div>
          </div>

          <div style={{ marginTop: 40, marginBottom: 48 }}>
            <BudgetBar segmentStarts={ROW_STARTS} />
          </div>

          <div style={{ flex: 1 }}>
            {BUDGET.map((b, i) => (
              <BudgetRow key={b.label} {...b} delay={ROW_STARTS[i]} />
            ))}
          </div>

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
      </SceneFrame>
    </AbsoluteFill>
  );
};
