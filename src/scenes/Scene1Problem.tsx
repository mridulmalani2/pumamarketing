import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/Background";
import { Beat } from "../components/Beat";
import { SceneFrame } from "../components/Layout";
import { Kicker, Headline, SubLine } from "../components/Type";
import { ImageSlot } from "../components/ImageSlot";
import { StatBig } from "../components/Charts";
import { MEDIA } from "../media";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";

// Scene 1 — The Problem (~25s / 750 frames)
export const Scene1Problem: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background intensity={0.18} />

      {/* A — #3 worldwide */}
      <Beat from={0} duration={185}>
        <SceneFrame>
          <Kicker index="0 1" label="The Problem" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 80 }}>
            <div>
              <StatBig value={3} prefix="#" label="World's largest sportswear brand" delay={20} size={280} />
            </div>
            <div style={{ flex: 1, height: 460 }}>
              <ImageSlot item={MEDIA.parisStreet} delay={24} />
            </div>
          </div>
        </SceneFrame>
      </Beat>

      {/* B — Gen Z stopped wearing it */}
      <Beat from={185} duration={195}>
        <SceneFrame>
          <Kicker index="0 1" label="The Problem" delay={4} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
            <Headline
              tokens={["Yet", "in", "France,", { t: "Gen", red: true }, { t: "Z", red: true }, "has", "stopped", "wearing", "it."]}
              delay={10}
              size={104}
            />
            <SubLine delay={60} size={30}>
              The brand has slipped out of the cultural conversation.
            </SubLine>
          </div>
        </SceneFrame>
      </Beat>

      {/* C — Competitors own the space */}
      <Beat from={380} duration={210}>
        <SceneFrame>
          <Kicker index="0 1" label="The Battlefield" delay={4} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26 }}>
            <Competitor name="NIKE" claim="owns the court" delay={14} />
            <Competitor name="ADIDAS" claim="owns the street" delay={30} />
            <Competitor name="ON · HOKA" claim="took the premium runners" delay={46} />
            <div style={{ marginTop: 18 }}>
              <PumaFalling delay={78} />
            </div>
          </div>
        </SceneFrame>
      </Beat>

      {/* D — Lost desirability → the problem we solve */}
      <Beat from={590} duration={160}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 120 }}>
          <Headline
            tokens={["Puma", "has", "lost", "its", { t: "desirability.", red: true }]}
            delay={8}
            size={110}
          />
          <div style={{ marginTop: 40 }}>
            <SubLine delay={64} size={34} color={COLORS.ink}>
              That is exactly the problem we are here to solve.
            </SubLine>
          </div>
        </AbsoluteFill>
      </Beat>
    </AbsoluteFill>
  );
};

const Competitor: React.FC<{ name: string; claim: string; delay: number }> = ({ name, claim, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 18 });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 24,
        borderBottom: `1px solid ${COLORS.line}`,
        paddingBottom: 14,
        opacity: e,
        transform: `translateX(${interpolate(e, [0, 1], [-30, 0])}px)`,
      }}
    >
      <span style={{ fontFamily: ARCHIVO_BLACK, fontSize: 64, color: COLORS.white }}>{name}</span>
      <span style={{ fontFamily: ARCHIVO, fontSize: 30, letterSpacing: 2, color: COLORS.muted }}>{claim}</span>
    </div>
  );
};

const PumaFalling: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 20 });
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 24, opacity: e }}>
      <span style={{ fontFamily: ARCHIVO_BLACK, fontSize: 64, color: COLORS.faint }}>PUMA</span>
      <span style={{ fontFamily: ARCHIVO, fontSize: 30, letterSpacing: 2, color: COLORS.red }}>— left behind</span>
    </div>
  );
};
