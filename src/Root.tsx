import { Composition } from "remotion";
import { Scene4Budget } from "./Scene4Budget";
import { DURATION_IN_FRAMES, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Scene4Budget"
      component={Scene4Budget}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
