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
  // Group thousands with a thin space (e.g. 250 000) for clean European-style figures.
  const formatted = progress.toLocaleString("fr-FR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
