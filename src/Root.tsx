import { Composition } from "remotion";
import { FPS, SCENES } from "./theme";
import { PumaPitch, PITCH_DURATION } from "./PumaPitch";
import { Scene1Problem } from "./scenes/Scene1Problem";
import { Scene2Initiative } from "./scenes/Scene2Initiative";
import { Scene3Benefits } from "./scenes/Scene3Benefits";
import { Scene4Budget } from "./scenes/Scene4Budget";
import { Scene5Closing } from "./scenes/Scene5Closing";

const W = 1920;
const H = 1080;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* The full 2:39 pitch */}
      <Composition id="PumaPitch" component={PumaPitch} durationInFrames={PITCH_DURATION} fps={FPS} width={W} height={H} />

      {/* Individual scenes — handy for previewing / re-rendering one at a time */}
      <Composition id="Scene1Problem" component={Scene1Problem} durationInFrames={SCENES.s1} fps={FPS} width={W} height={H} />
      <Composition id="Scene2Initiative" component={Scene2Initiative} durationInFrames={SCENES.s2} fps={FPS} width={W} height={H} />
      <Composition id="Scene3Benefits" component={Scene3Benefits} durationInFrames={SCENES.s3} fps={FPS} width={W} height={H} />
      <Composition id="Scene4Budget" component={Scene4Budget} durationInFrames={SCENES.s4} fps={FPS} width={W} height={H} />
      <Composition id="Scene5Closing" component={Scene5Closing} durationInFrames={SCENES.s5} fps={FPS} width={W} height={H} />
    </>
  );
};
