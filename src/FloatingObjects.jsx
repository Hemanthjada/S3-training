
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Objects() {
  const cubeRef = useRef();
  const sphereRef = useRef();
  const diamondRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.5;
      cubeRef.current.rotation.y += delta * 0.7;
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.4;
    }

    if (diamondRef.current) {
      diamondRef.current.rotation.x += delta * 0.6;
      diamondRef.current.rotation.z += delta * 0.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.3;
      ringRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 4]} intensity={3} color="#00dfff" />
      <pointLight position={[-3, -2, 2]} intensity={2} color="#087cff" />

      {/* 3D CUBE */}
      <Float speed={2} floatIntensity={0.7}>
        <mesh ref={cubeRef} position={[-1.3, 0.7, 0]}>
          <boxGeometry args={[0.65, 0.65, 0.65]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* FLOATING SPHERE */}
      <Float speed={1.5} floatIntensity={0.8}>
        <mesh ref={sphereRef} position={[1.2, 0.8, 0]}>
          <icosahedronGeometry args={[0.48, 2]} />
          <meshStandardMaterial
            color="#00dfff"
            metalness={0.7}
            roughness={0.15}
            wireframe
          />
        </mesh>
      </Float>

      {/* 3D DIAMOND */}
      <Float speed={2.2} floatIntensity={0.6}>
        <mesh ref={diamondRef} position={[1.3, -0.9, 0]}>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* GLOWING RING */}
      <Float speed={1.8} floatIntensity={0.5}>
        <mesh ref={ringRef} position={[-1.2, -0.9, 0]}>
          <torusGeometry args={[0.45, 0.025, 16, 80]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>
    </>
  );
}

function FloatingObjects() {
  return (
    <div className="floating-objects">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Objects />
      </Canvas>
    </div>
  );
}

export default FloatingObjects;
