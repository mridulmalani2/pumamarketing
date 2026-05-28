import { interpolate, useCurrentFrame, Easing } from "remotion";

/**
 * Counts up from 0 to `value` starting at `delay`, over `duration` frames.
 * Used for the €8M total and each bucket figure so the numbers "land".
 */
export const AnimatedNumber: React.FC<{
  value: number;
  delay?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}> = ({ value, delay = 0, duration = 24, decimals = 1, prefix = "", suffix = "", style }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={style}>
      {prefix}
      {progress.toFixed(decimals)}
      {suffix}
    </span>
  );
};
