import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BUDGET, COLORS, TOTAL } from "../theme";

const BAR_WIDTH = 1320;
const BAR_HEIGHT = 26;

/**
 * A single horizontal bar split into the three budget segments.
 * Each segment grows to its proportional width when its row is revealed,
 * so the bar fills in lockstep with the voiceover.
 */
export const BudgetBar: React.FC<{ segmentStarts: number[] }> = ({ segmentStarts }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: BAR_WIDTH,
        height: BAR_HEIGHT,
        borderRadius: BAR_HEIGHT,
        background: COLORS.bgSoft,
        border: `1px solid ${COLORS.line}`,
        display: "flex",
        overflow: "hidden",
      }}
    >
      {BUDGET.map((b, i) => {
        const grow = spring({
          frame: frame - segmentStarts[i],
          fps,
          config: { damping: 200 },
          durationInFrames: 22,
        });
        const targetW = (b.value / TOTAL) * BAR_WIDTH;
        return (
          <div
            key={b.label}
            style={{
              width: targetW * grow,
              height: "100%",
              background: b.color,
              borderRight: i < BUDGET.length - 1 ? `2px solid ${COLORS.bg}` : "none",
            }}
          />
        );
      })}
    </div>
  );
};
