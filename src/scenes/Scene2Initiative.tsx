import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/Background";
import { Beat } from "../components/Beat";
import { SceneFrame } from "../components/Layout";
import { Kicker, Headline, SubLine } from "../components/Type";
import { ImageSlot } from "../components/ImageSlot";
import { MEDIA, MediaItem } from "../media";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";

// Scene 2 — The Initiative (~45s / 1350 frames)
export const Scene2Initiative: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background intensity={0.15} />

      {/* Intro */}
      <Beat from={0} duration={185}>
        <SceneFrame>
          <Kicker index="0 2" label="The Initiative" delay={6} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}>
            <Headline tokens={["Our", "initiative", "rests", "on", { t: "three", red: true }, { t: "levers.", red: true }]} delay={12} size={108} />
            <SubLine delay={66} size={30}>
              One to create desire. One to build community. One to earn trust.
            </SubLine>
          </div>
        </SceneFrame>
      </Beat>

      <Lever
        from={185}
        duration={385}
        num="01"
        title={["Exclusive", { t: "Paris", red: true }, "Drop"]}
        kicker="Create the event"
        points={["Capsule co-created with French artists", "Launched as a limited Paris drop", "The queue. The buzz. The scarcity."]}
        media={[MEDIA.drop, MEDIA.speedcat]}
      />

      <Lever
        from={570}
        duration={385}
        num="02"
        title={["Run", { t: "Community", red: true }]}
        kicker="Build loyalty"
        points={["Events + local club partnerships", "TikTok-first creator content", "Repeat engagement, week after week"]}
        media={[MEDIA.runClub, MEDIA.duplantis]}
      />

      <Lever
        from={955}
        duration={395}
        num="03"
        title={["Take-Back", "&", { t: "Repair", red: true }]}
        kicker="Earn trust"
        points={["EU collect · repair · resell loop", "Sustainability you can see", "Long-term brand value"]}
        media={[MEDIA.foreverBetter, MEDIA.repair]}
      />
    </AbsoluteFill>
  );
};

const Lever: React.FC<{
  from: number;
  duration: number;
  num: string;
  title: (string | { t: string; red?: boolean })[];
  kicker: string;
  points: string[];
  media: MediaItem[];
}> = ({ from, duration, num, title, kicker, points, media }) => {
  return (
    <Beat from={from} duration={duration}>
      <SceneFrame>
        <Kicker index="0 2" label={`The Initiative · Lever ${num}`} delay={6} />
        <div style={{ flex: 1, display: "flex", gap: 70, alignItems: "center" }}>
          {/* left: number + title + points */}
          <div style={{ flex: 1.05 }}>
            <BigNum num={num} delay={14} />
            <div style={{ marginTop: 6, marginBottom: 26 }}>
              <Headline tokens={title} delay={26} size={84} />
            </div>
            {points.map((p, i) => (
              <Point key={i} text={p} delay={56 + i * 12} />
            ))}
          </div>
          {/* right: stacked media */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, height: 720 }}>
            <div style={{ flex: 1.4 }}>
              <ImageSlot item={media[0]} delay={30} zoom="in" />
            </div>
            <div style={{ flex: 1 }}>
              <ImageSlot item={media[1]} delay={48} zoom="out" />
            </div>
          </div>
        </div>
      </SceneFrame>
    </Beat>
  );
};

const BigNum: React.FC<{ num: string; delay: number }> = ({ num, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 22 });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: e, transform: `translateX(${interpolate(e, [0, 1], [-24, 0])}px)` }}>
      <span style={{ fontFamily: ARCHIVO_BLACK, fontSize: 96, color: COLORS.red, lineHeight: 1 }}>{num}</span>
      <span style={{ width: 70, height: 4, background: COLORS.line }} />
    </div>
  );
};

const Point: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 16 });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18, opacity: e, transform: `translateY(${interpolate(e, [0, 1], [14, 0])}px)` }}>
      <span style={{ width: 10, height: 10, background: COLORS.red, borderRadius: 2 }} />
      <span style={{ fontFamily: ARCHIVO, fontSize: 30, letterSpacing: 1, color: COLORS.ink }}>{text}</span>
    </div>
  );
};
