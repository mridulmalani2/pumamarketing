import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Beat } from "../components/Beat";
import { SceneFrame, Wordmark } from "../components/Layout";
import { Headline, SubLine } from "../components/Type";
import { ImageSlot } from "../components/ImageSlot";
import { MEDIA } from "../media";
import { ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";

// Scene 5 — Closing (~16s / 480 frames)
export const Scene5Closing: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background intensity={0.2} />

      {/* Fast montage of the strongest visuals */}
      <MontageShot from={0} item={MEDIA.athlete} word="DNA." />
      <MontageShot from={42} item={MEDIA.speedcat} word="TECHNOLOGY." />
      <MontageShot from={84} item={MEDIA.parisPresence} word="HISTORY." />
      <MontageShot from={126} item={MEDIA.drop} word="BOLDNESS." />

      {/* Statement */}
      <Beat from={180} duration={155}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 120 }}>
          <Headline
            tokens={["What", "it", "needs", "is", "the", { t: "boldness", red: true }]}
            delay={8}
            size={104}
          />
          <div style={{ marginTop: 22 }}>
            <Headline tokens={["to", "claim", "its", "place", "in", { t: "France.", red: true }]} delay={34} size={104} />
          </div>
        </AbsoluteFill>
      </Beat>

      {/* Wordmark + tagline close */}
      <Beat from={335} duration={145} fade={16}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", backgroundColor: COLORS.bg }}>
          <SceneFrame pad={0}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
              <Wordmark delay={6} size={170} tagline />
              <div style={{ marginTop: 8 }}>
                <SubLine delay={70} size={32} color={COLORS.ink} tracking={6}>
                  INVEST WITH US.
                </SubLine>
              </div>
            </AbsoluteFill>
          </SceneFrame>
        </AbsoluteFill>
      </Beat>
    </AbsoluteFill>
  );
};

const MontageShot: React.FC<{ from: number; item: typeof MEDIA[string]; word: string }> = ({ from, item, word }) => {
  return (
    <Beat from={from} duration={52} fade={7}>
      <AbsoluteFill style={{ padding: 80 }}>
        <ImageSlot item={item} delay={0} zoom="in" showCaption={false} radius={22} />
        <WordTag word={word} />
      </AbsoluteFill>
    </Beat>
  );
};

const WordTag: React.FC<{ word: string }> = ({ word }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [4, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <div
        style={{
          fontFamily: ARCHIVO_BLACK,
          fontSize: 130,
          color: COLORS.white,
          letterSpacing: 2,
          opacity: o,
          textShadow: "0 8px 40px rgba(0,0,0,0.7)",
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};
