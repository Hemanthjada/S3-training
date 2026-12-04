
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

function AboutObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.8} floatIntensity={0.7}>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.85, 0.035, 16, 100]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>

      <Float speed={2.2} floatIntensity={1}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.48, 1]} />
          <meshStandardMaterial
            color="#087cff"
            wireframe
            metalness={0.8}
          />
        </mesh>
      </Float>

      <Float speed={2.5} floatIntensity={1}>
        <mesh position={[-1.1, 0.6, 0]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>

      <Float speed={2} floatIntensity={1}>
        <mesh position={[1.1, -0.6, 0]}>
          <octahedronGeometry args={[0.25]} />
          <meshStandardMaterial color="#087cff" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function SolutionObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={group}>
      {/* Cloud */}
      <Float speed={1.8} floatIntensity={0.7}>
        <mesh position={[-1.1, 0.45, 0]}>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#087cff" metalness={0.5} />
        </mesh>
        <mesh position={[-0.8, 0.55, 0]}>
          <sphereGeometry args={[0.3, 24, 24]} />
          <meshStandardMaterial color="#00dfff" metalness={0.5} />
        </mesh>
        <mesh position={[-0.55, 0.4, 0]}>
          <sphereGeometry args={[0.25, 24, 24]} />
          <meshStandardMaterial color="#087cff" metalness={0.5} />
        </mesh>
      </Float>

      {/* Database */}
      <Float speed={2} floatIntensity={0.6}>
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.75, 32, 1, true]} />
          <meshStandardMaterial color="#00dfff" wireframe />
        </mesh>
      </Float>

      {/* Security Shield */}
      <Float speed={2.3} floatIntensity={0.8}>
        <mesh position={[1.05, 0.45, 0]}>
          <octahedronGeometry args={[0.48]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

function InsightObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((item) => (
        <Float key={item} speed={1.5 + item * 0.3} floatIntensity={0.5}>
          <mesh position={[-1.2 + item * 0.8, -0.3, 0]}>
            <boxGeometry args={[0.25, 0.7 + item * 0.2, 0.25]} />
            <meshStandardMaterial
              color={item % 2 === 0 ? "#087cff" : "#00dfff"}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}

      <Float speed={2} floatIntensity={0.8}>
        <mesh position={[0, 0.8, 0]}>
          <torusGeometry args={[0.45, 0.025, 16, 64]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>
    </group>
  );
}

function CareerObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.8} floatIntensity={0.8}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color="#087cff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.3} floatIntensity={1}>
        <mesh position={[0.9, 0.5, 0]}>
          <octahedronGeometry args={[0.35]} />
          <meshBasicMaterial color="#00dfff" wireframe />
        </mesh>
      </Float>

      <Float speed={2} floatIntensity={0.7}>
        <mesh position={[-0.9, -0.5, 0]}>
          <torusGeometry args={[0.35, 0.03, 16, 64]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>
    </group>
  );
}

function ContactObjects() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.2;
      group.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} floatIntensity={0.6}>
        <mesh>
          <torusGeometry args={[0.8, 0.035, 16, 100]} />
          <meshBasicMaterial color="#00dfff" />
        </mesh>
      </Float>

      {[0, 1, 2, 3, 4, 5].map((item) => {
        const angle = (item / 6) * Math.PI * 2;

        return (
          <Float key={item} speed={2 + item * 0.1} floatIntensity={0.8}>
            <mesh
              position={[
                Math.cos(angle) * 0.8,
                Math.sin(angle) * 0.8,
                0,
              ]}
            >
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color="#00dfff" />
            </mesh>
          </Float>
        );
      })}

      <Float speed={2} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[0.4, 1]} />
          <meshStandardMaterial color="#087cff" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContent({ variant }) {
  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 4]} intensity={2.5} color="#00dfff" />
      <pointLight position={[-3, -2, 2]} intensity={1.5} color="#087cff" />

      <Sparkles
        count={35}
        scale={4}
        size={2}
        speed={0.3}
        color="#00dfff"
      />

      {variant === "about" && <AboutObjects />}
      {variant === "solutions" && <SolutionObjects />}
      {variant === "insights" && <InsightObjects />}
      {variant === "careers" && <CareerObjects />}
      {variant === "contact" && <ContactObjects />}
    </>
  );
}

function Section3D({ variant = "about", className = "" }) {
  return (
    <div className={`section-3d ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <SceneContent variant={variant} />
      </Canvas>
    </div>
  );
}

export default Section3D;
