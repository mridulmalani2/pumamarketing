import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SCENES, TRANSITION } from "./theme";
import { Scene1Problem } from "./scenes/Scene1Problem";
import { Scene2Initiative } from "./scenes/Scene2Initiative";
import { Scene3Benefits } from "./scenes/Scene3Benefits";
import { Scene4Budget } from "./scenes/Scene4Budget";
import { Scene5Closing } from "./scenes/Scene5Closing";

const sceneList = Object.values(SCENES);
// Total = sum of scene lengths minus the frames each crossfade consumes.
export const PITCH_DURATION = sceneList.reduce((a, b) => a + b, 0) - (sceneList.length - 1) * TRANSITION;

const trans = () => (
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />
);

export const PumaPitch: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENES.s1}>
          <Scene1Problem />
        </TransitionSeries.Sequence>
        {trans()}
        <TransitionSeries.Sequence durationInFrames={SCENES.s2}>
          <Scene2Initiative />
        </TransitionSeries.Sequence>
        {trans()}
        <TransitionSeries.Sequence durationInFrames={SCENES.s3}>
          <Scene3Benefits />
        </TransitionSeries.Sequence>
        {trans()}
        <TransitionSeries.Sequence durationInFrames={SCENES.s4}>
          <Scene4Budget />
        </TransitionSeries.Sequence>
        {trans()}
        <TransitionSeries.Sequence durationInFrames={SCENES.s5}>
          <Scene5Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/*
        MASTER AUDIO — add your recorded voiceover + a low music bed:
          import { Audio, staticFile } from "remotion";
          <Audio src={staticFile("voiceover.mp3")} />
          <Audio src={staticFile("music.mp3")} volume={0.12} />
        See docs/voiceover-script.md for the per-scene lines and timecodes.
      */}
    </AbsoluteFill>
  );
};
