
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function MovingObjects() {
  const cube = useRef();
  const crystal = useRef();
  const ring = useRef();
  const sphere = useRef();
  const pyramid = useRef();

  useFrame((state, delta) => {
    if (cube.current) {
      cube.current.rotation.x += delta * 0.7;
      cube.current.rotation.y += delta * 0.8;
    }

    if (crystal.current) {
      crystal.current.rotation.y += delta * 0.9;
    }

    if (ring.current) {
      ring.current.rotation.x += delta * 0.6;
      ring.current.rotation.y += delta * 0.8;
    }

    if (sphere.current) {
      sphere.current.rotation.y += delta * 0.7;
    }

    if (pyramid.current) {
      pyramid.current.rotation.y += delta * 0.8;
      pyramid.current.rotation.x += delta * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[2, 3, 4]} intensity={3} color="#00dfff" />

      {/* Floating Cube */}
      <Float speed={2} floatIntensity={1}>
        <mesh ref={cube} position={[-2, 0, 0]}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Crystal */}
      <Float speed={2.5} floatIntensity={1.2}>
        <mesh ref={crystal} position={[-1, 0.5, 0]}>
          <icosahedronGeometry args={[0.35, 1]} />
          <meshStandardMaterial
            color="#00dfff"
            metalness={0.7}
            roughness={0.15}
            wireframe
          />
        </mesh>
      </Float>

      {/* Rotating Ring */}
      <Float speed={2} floatIntensity={0.8}>
        <mesh ref={ring} position={[0, -0.1, 0]}>
          <torusGeometry args={[0.4, 0.035, 16, 64]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>

      {/* Glowing Sphere */}
      <Float speed={2.8} floatIntensity={1}>
        <mesh ref={sphere} position={[1, 0.5, 0]}>
          <sphereGeometry args={[0.3, 24, 24]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.9}
            roughness={0.1}
            wireframe
          />
        </mesh>
      </Float>

      {/* Pyramid */}
      <Float speed={2.3} floatIntensity={1}>
        <mesh ref={pyramid} position={[2, -0.1, 0]}>
          <coneGeometry args={[0.35, 0.6, 4]} />
          <meshStandardMaterial
            color="#00dfff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>
    </>
  );
}

function DownwardObjects() {
  return (
    <div className="downward-3d">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <MovingObjects />
      </Canvas>
    </div>
  );
}

export default DownwardObjects;
