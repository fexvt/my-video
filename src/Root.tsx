import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { BRIDGE_FRAMES, BridgeShort } from "./videos/bridge/Bridge";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {/* cartoon-3d-short template: copy src/videos/bridge to start a new short */}
      <Composition
        id="BridgeShort"
        component={BridgeShort}
        durationInFrames={BRIDGE_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
