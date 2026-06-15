import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

const MODEL_PATH = "/models/humanoid_model.glb";

export default function AvatarModel({
  height = 175,
  shoulderWidth = 48,
  chest = 95,
}) {
  const { scene } = useGLTF(MODEL_PATH);

  const avatar = useMemo(() => {
    const clonedScene = scene.clone(true);

    clonedScene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        if (child.material) {
          child.material.needsUpdate = true;
        }
      }
    });

    return clonedScene;
  }, [scene]);

  /*
    Base model dimensions:
    Height: 175 cm
    Arm span: 175 cm
    Depth: 28 cm

    We scale:
    Y = height
    X = shoulder/body width approximation
    Z = chest/depth approximation
  */

  const heightScale = height / 175;
  const widthScale = shoulderWidth / 48;
  const depthScale = chest / 95;

  return (
    <primitive
      object={avatar}
      position={[0, 0, 0]}
      scale={[widthScale, heightScale, depthScale]}
    />
  );
}

useGLTF.preload(MODEL_PATH);