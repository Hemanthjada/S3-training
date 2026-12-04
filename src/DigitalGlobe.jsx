
import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
  Sparkles,
} from "@react-three/drei";

function Globe() {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.25}
      floatIntensity={0.4}
    >
      <group>
        {/* Main globe */}
        <mesh>
          <sphereGeometry args={[1.55, 64, 64]} />
          <meshBasicMaterial
            color="#087cff"
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Inner glow */}
        <mesh>
          <sphereGeometry args={[1.48, 48, 48]} />
          <meshBasicMaterial
            color="#00cfff"
            transparent
            opacity={0.045}
          />
        </mesh>

        {/* First orbit ring */}
        <mesh rotation={[1.1, 0.4, 0]}>
          <torusGeometry args={[1.9, 0.012, 16, 150]} />
          <meshBasicMaterial color="#00e5ff" />
        </mesh>

        {/* Second orbit ring */}
        <mesh rotation={[0.5, 1.2, 0.7]}>
          <torusGeometry args={[2.05, 0.008, 16, 150]} />
          <meshBasicMaterial color="#168bff" />
        </mesh>

        {/* Third orbit ring */}
        <mesh rotation={[1.7, 0.2, 0.9]}>
          <torusGeometry args={[2.2, 0.006, 16, 150]} />
          <meshBasicMaterial color="#00aaff" />
        </mesh>

        {/* Glowing location points */}
        <mesh position={[0.4, 0.7, 1.25]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[-0.7, -0.4, 1.25]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#00eaff" />
        </mesh>

        <mesh position={[0.9, -0.2, 0.9]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#00eaff" />
        </mesh>
      </group>
    </Float>
  );
}

function DigitalGlobe() {
  return (
    <div className="globe-container">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[5, 5, 5]} intensity={2} />

        <Stars
          radius={80}
          depth={40}
          count={1600}
          factor={3}
          fade
          speed={0.7}
        />

        <Sparkles
          count={100}
          scale={5}
          size={2.5}
          speed={0.4}
          color="#00dfff"
        />

        <Globe />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.65}
        />
      </Canvas>
    </div>
  );
}

export default DigitalGlobe;
