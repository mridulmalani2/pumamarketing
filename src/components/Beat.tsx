import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";

/** A sub-moment inside a scene: mounts for [from, from+duration) and fades in/out. */
export const Beat: React.FC<{
  from: number;
  duration: number;
  fade?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ from, duration, fade = 12, children, style }) => {
  return (
    <Sequence from={from} durationInFrames={duration} layout="none">
      <FadeIO duration={duration} fade={fade} style={style}>
        {children}
      </FadeIO>
    </Sequence>
  );
};

const FadeIO: React.FC<{ duration: number; fade: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  duration,
  fade,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, fade, duration - fade, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity, ...style }}>{children}</AbsoluteFill>;
};
