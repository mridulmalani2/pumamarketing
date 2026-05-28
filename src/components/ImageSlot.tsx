import { AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { ARCHIVO, ARCHIVO_BLACK } from "../fonts";
import { COLORS } from "../theme";
import type { MediaItem } from "../media";
import { Grain } from "./Background";

const TONES: Record<string, [string, string]> = {
  red: ["#2A0009", "#E4002B"],
  mono: ["#101010", "#3A3A3A"],
  green: ["#06140A", "#39B54A"],
};

/**
 * A framed media tile.
 * - If `item.src` is set → real photo from public/media with a Ken Burns move + duotone wash.
 * - Otherwise → an art-directed placeholder (gradient + grain + ghost wordmark + caption).
 * Either way it animates, so the film never looks like it has empty boxes.
 */
export const ImageSlot: React.FC<{
  item: MediaItem;
  delay?: number;
  zoom?: "in" | "out";
  radius?: number;
  showCaption?: boolean;
}> = ({ item, delay = 0, zoom = "in", radius = 18, showCaption = true }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [c0, c1] = TONES[item.tone ?? "mono"];

  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 20 });
  const local = Math.max(0, frame - delay);
  // slow continuous Ken Burns over the slot's life
  const k = interpolate(local, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  const scale = zoom === "in" ? 1.06 + k * 0.12 : 1.18 - k * 0.12;
  const panX = interpolate(k, [0, 1], [-2.5, 2.5]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: radius,
        overflow: "hidden",
        border: `1px solid ${COLORS.line}`,
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.97, 1])})`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
      }}
    >
      {item.src ? (
        <Img
          src={staticFile(`media/${item.src}`)}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale}) translateX(${panX}%)` }}
        />
      ) : (
        <AbsoluteFill
          style={{
            transform: `scale(${scale}) translateX(${panX}%)`,
            background: `radial-gradient(120% 120% at 30% 20%, ${c1}55, transparent 55%),
                         linear-gradient(150deg, ${c0}, ${COLORS.bg} 70%)`,
          }}
        >
          {/* diagonal lookbook lines */}
          <AbsoluteFill
            style={{
              background: `repeating-linear-gradient(115deg, ${c1}10 0 2px, transparent 2px 26px)`,
              opacity: 0.5,
            }}
          />
          {/* ghost wordmark */}
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: ARCHIVO_BLACK, fontSize: 120, letterSpacing: 4, color: "#FFFFFF", opacity: 0.05 }}>
              PUMA
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      <Grain opacity={0.06} />

      {showCaption && (
        <div style={{ position: "absolute", left: 18, bottom: 16, right: 18, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 8, background: COLORS.red }} />
          <div style={{ fontFamily: ARCHIVO, fontSize: 17, letterSpacing: 2, color: COLORS.ink, textShadow: "0 2px 8px #000" }}>
            {item.label.toUpperCase()}
          </div>
          {!item.src && (
            <div style={{ marginLeft: "auto", fontFamily: ARCHIVO, fontSize: 13, letterSpacing: 2, color: COLORS.faint }}>
              {item.source.toUpperCase()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
