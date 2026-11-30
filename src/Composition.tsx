import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={150}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
    />
  );
};

// All motion is derived from the current frame (never from a clock or
// useFrame), so every render of a given frame looks identical.
const SpinningCube: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Pop in over the first second.
  const scale = spring({ frame, fps, config: { damping: 12 } });

  // Exactly one full turn on Y across the whole video, so it loops cleanly.
  const rotationY = interpolate(frame, [0, durationInFrames], [0, Math.PI * 2]);
  const rotationX = Math.sin((frame / durationInFrames) * Math.PI * 2) * 0.4;
  const bob = Math.sin((frame / durationInFrames) * Math.PI * 4) * 0.15;

  return (
    <mesh
      position={[0, bob, 0]}
      rotation={[rotationX, rotationY, 0]}
      scale={scale}
    >
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color="#4f7cff" roughness={0.35} metalness={0.2} />
    </mesh>
  );
};

export const MyComponent: React.FC<Props> = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0f1a" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <pointLight position={[-4, -2, 2]} intensity={20} color="#ff6ad5" />
        <SpinningCube />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
