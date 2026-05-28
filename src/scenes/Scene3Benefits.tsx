import { AbsoluteFill } from "remotion";
import { Background } from "../components/Background";
import { Beat } from "../components/Beat";
import { SceneFrame } from "../components/Layout";
import { Kicker, Headline, SubLine } from "../components/Type";
import { StatBig, Ring, CompareBars } from "../components/Charts";
import { ImageSlot } from "../components/ImageSlot";
import { MEDIA } from "../media";
import { COLORS } from "../theme";

// Scene 3 — The Benefits (~55s / 1650 frames). Three axes from the brief.
export const Scene3Benefits: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background intensity={0.14} />

      {/* Intro */}
      <Beat from={0} duration={150}>
        <SceneFrame>
          <Kicker index="0 3" label="The Benefits" delay={6} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26 }}>
            <Headline tokens={["The", { t: "value", red: true }, "we", "create."]} delay={12} size={112} />
            <SubLine delay={56} size={30}>
              Across business, the consumer, and people &amp; planet.
            </SubLine>
          </div>
        </SceneFrame>
      </Beat>

      {/* ---- AXIS 1 · BUSINESS ---- */}
      <Beat from={150} duration={260}>
        <SceneFrame>
          <Kicker index="Axis 01" label="Business Value" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
            <StatBig value={12} prefix="+€" suffix="M" label="Additional revenue · Year 1" delay={20} size={170} accent />
            <div style={{ width: 1, height: 240, background: COLORS.line }} />
            <StatBig value={1.5} decimals={1} prefix="+" suffix="pp" label="Gross margin improvement" delay={40} size={170} />
          </div>
        </SceneFrame>
      </Beat>

      <Beat from={410} duration={300}>
        <SceneFrame>
          <Kicker index="Axis 01" label="Business Value" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
            <Ring to={50} from={27} label="DTC share by Year 3" delay={24} color={COLORS.red} />
            <Ring to={35} from={18} label="Gen Z top-of-mind" delay={48} color={COLORS.white} />
            <StatBig value={12} prefix="+" suffix="pts" label="Brand consideration vs Adidas" delay={70} size={120} accent />
          </div>
        </SceneFrame>
      </Beat>

      {/* ---- AXIS 2 · CONSUMER ---- */}
      <Beat from={710} duration={370}>
        <SceneFrame>
          <Kicker index="Axis 02" label="Consumer Value" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 70 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 56 }}>
              <StatBig value={250000} prefix="" label="Run Club members by Year 3" delay={22} size={130} accent />
              <StatBig value={5} prefix="x" label="Repeat purchase rate vs non-members" delay={50} size={130} />
            </div>
            <div style={{ flex: 0.9, height: 620 }}>
              <ImageSlot item={MEDIA.genz} delay={30} />
            </div>
          </div>
        </SceneFrame>
      </Beat>

      {/* ---- AXIS 3 · PEOPLE & PLANET ---- */}
      <Beat from={1080} duration={300}>
        <SceneFrame>
          <Kicker index="Axis 03" label="People & Planet" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
            <StatBig value={100000} label="Items diverted from landfill · Year 3" delay={22} size={150} accent />
            <div style={{ width: 1, height: 260, background: COLORS.line }} />
            <Ring to={95} from={90} label="Sustainable materials" delay={44} color={COLORS.green} />
          </div>
        </SceneFrame>
      </Beat>

      <Beat from={1380} duration={270}>
        <SceneFrame>
          <Kicker index="Axis 03" label="People & Planet" delay={6} />
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 70 }}>
            <CompareBars
              a={{ label: "Today", value: 20000 }}
              b={{ label: "Year 3", value: 100000 }}
              max={110000}
              delay={20}
              height={330}
            />
            <div style={{ flex: 1 }}>
              <Headline tokens={["From", { t: "reporting", red: true }, "to", { t: "living", red: true }, "it."]} delay={40} size={70} />
              <div style={{ marginTop: 22 }}>
                <SubLine delay={80} size={28}>
                  Take-back participation, items per year. Genuine trust, not greenwashing.
                </SubLine>
              </div>
            </div>
          </div>
        </SceneFrame>
      </Beat>
    </AbsoluteFill>
  );
};
