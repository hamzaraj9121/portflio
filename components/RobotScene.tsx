"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Robot() {
  const { scene } = useGLTF("/models/robo.glb");
  const robotRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const initialPosition = useRef(-2);

  useEffect(() => {
    const handleMouseMove = (event: globalThis.MouseEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    const robot = robotRef.current;
    if (!robot) return;

    const { x, y } = pointer.current;
    robot.rotation.y = THREE.MathUtils.damp(robot.rotation.y, x * 0.4, 4, delta);
    robot.rotation.x = THREE.MathUtils.damp(robot.rotation.x, -y * 0.12, 4, delta);
    robot.position.y =
      initialPosition.current + Math.sin(state.clock.elapsedTime * 1.3) * 0.12;
  });

  useEffect(() => {
    const bonePairs = [
      ["LeftShoulder_012", "RightShoulder_016"],
      ["LeftArm_013", "RightArm_017"],
      ["LeftForeArm_014", "RightForeArm_018"],
      ["LeftHand_015", "RightHand_019"],
    ] as const;
    const reflection = new THREE.Matrix4().makeScale(-1, 1, 1);
    const reflectedRotation = new THREE.Matrix4();

    scene.updateMatrixWorld(true);

    for (const [leftName, rightName] of bonePairs) {
      const leftBone = scene.getObjectByName(leftName);
      const rightBone = scene.getObjectByName(rightName);

      if (
        !(leftBone instanceof THREE.Bone) ||
        !(rightBone instanceof THREE.Bone)
      ) {
        throw new Error(
          `Could not find arm bones "${leftName}" and "${rightName}".`
        );
      }

      if (!rightBone.parent) {
        throw new Error(`Right arm bone "${rightName}" has no parent.`);
      }

      const leftWorldRotation = leftBone.getWorldQuaternion(
        new THREE.Quaternion()
      );
      reflectedRotation.makeRotationFromQuaternion(leftWorldRotation);
      reflectedRotation.premultiply(reflection).multiply(reflection);

      const reflectedWorldRotation = new THREE.Quaternion().setFromRotationMatrix(
        reflectedRotation
      );
      const parentWorldRotation = rightBone.parent.getWorldQuaternion(
        new THREE.Quaternion()
      );

      rightBone.quaternion.copy(
        parentWorldRotation.invert().multiply(reflectedWorldRotation)
      );
      scene.updateMatrixWorld(true);
    }
  }, [scene]);

  return (
    <group ref={robotRef} position={[0, 0, -3]} scale={2.1}>
      <primitive object={scene} />
    </group>
  );
}

export default function RobotScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.75]}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.8} />
      <directionalLight position={[3, 5, 5]} intensity={3} />
      <directionalLight
        position={[-4, 2, 1]}
        intensity={1.5}
        color="#ffcf6c"
      />
      <Suspense fallback={null}>
        <Robot />
        <ContactShadows
          position={[0, -1.18, 0]}
          opacity={0.2}
          scale={4}
          blur={2.5}
          far={3}
        />
      </Suspense>
    </Canvas>
  );
}
