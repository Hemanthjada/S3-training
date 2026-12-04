
import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function MiniRobot({ pose }) {
  const body = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const eyes = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (!body.current) return;

    // COLLAPSE ANIMATION
    if (pose === "collapsed") {
      body.current.scale.set(0.12, 0.12, 0.12);
      body.current.rotation.z = Math.sin(t * 20) * 0.3;
      return;
    }

    body.current.scale.set(1, 1, 1);

    // FLYING MOVEMENT
    if (pose === "flying") {
      body.current.position.y = Math.sin(t * 3) * 0.16;
      body.current.rotation.z = Math.sin(t * 2) * 0.08;
    }

    // WALKING MOVEMENT
    else if (pose === "walking") {
      body.current.position.y = Math.abs(Math.sin(t * 10)) * 0.04;
      body.current.rotation.z = 0;
    }

    // SITTING MOVEMENT
    else if (pose === "sitting") {
      body.current.position.y = -0.08;
      body.current.rotation.z = 0;
    }

    // NORMAL / HOVER
    else {
      body.current.position.y = Math.sin(t * 2) * 0.03;
      body.current.rotation.z = 0;
    }

    // HEAD MOVEMENT
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 1.5) * 0.1;
    }

    // WALKING ARMS AND LEGS
    if (pose === "walking") {
      const step = Math.sin(t * 10) * 0.55;

      if (leftLeg.current) leftLeg.current.rotation.x = step;
      if (rightLeg.current) rightLeg.current.rotation.x = -step;

      if (leftArm.current) leftArm.current.rotation.x = -step * 0.7;
      if (rightArm.current) rightArm.current.rotation.x = step * 0.7;
    }

    // FLYING ARMS AND LEGS
    else if (pose === "flying") {
      if (leftLeg.current) leftLeg.current.rotation.x = 0.2;
      if (rightLeg.current) rightLeg.current.rotation.x = -0.2;

      if (leftArm.current) {
        leftArm.current.rotation.x = Math.sin(t * 7) * 0.25;
      }

      if (rightArm.current) {
        rightArm.current.rotation.x = Math.sin(t * 7) * 0.25;
      }
    }

    // SITTING POSE
    else if (pose === "sitting") {
      if (leftLeg.current) leftLeg.current.rotation.x = -1.2;
      if (rightLeg.current) rightLeg.current.rotation.x = -1.2;

      if (leftArm.current) leftArm.current.rotation.x = -0.3;
      if (rightArm.current) rightArm.current.rotation.x = -0.3;
    }

    // NORMAL POSE
    else {
      if (leftLeg.current) leftLeg.current.rotation.x = 0;
      if (rightLeg.current) rightLeg.current.rotation.x = 0;
      if (leftArm.current) leftArm.current.rotation.x = 0;
      if (rightArm.current) rightArm.current.rotation.x = 0;
    }

    // EYE BLINK
    const blink = Math.sin(t * 0.8) > 0.985 ? 0.12 : 1;

    eyes.current.forEach((eye) => {
      if (eye) eye.scale.y = blink;
    });
  });

  return (
    <group ref={body}>

      {/* HEAD */}
      <group ref={head} position={[0, 0.85, 0]}>

        <mesh scale={[1, 0.9, 0.82]}>
          <sphereGeometry args={[0.36, 48, 48]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            roughness={0.17}
            metalness={0.08}
            clearcoat={1}
          />
        </mesh>

        {/* BLACK FACE VISOR */}
        <mesh
          position={[0, -0.015, 0.235]}
          scale={[0.82, 0.58, 0.2]}
        >
          <sphereGeometry args={[0.27, 48, 48]} />
          <meshPhysicalMaterial
            color="#020712"
            roughness={0.08}
            metalness={0.3}
            clearcoat={1}
          />
        </mesh>

        {/* BLUE EYES */}
        {[-0.105, 0.105].map((x, i) => (
          <mesh
            key={i}
            ref={(el) => (eyes.current[i] = el)}
            position={[x, 0, 0.31]}
          >
            <sphereGeometry args={[0.045, 24, 24]} />
            <meshBasicMaterial color="#00aaff" />
          </mesh>
        ))}

        <pointLight
          position={[0, 0, 0.5]}
          color="#008cff"
          intensity={0.5}
          distance={0.8}
        />
      </group>

      {/* NECK */}
      <mesh position={[0, 0.43, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 0.16, 24]} />
        <meshStandardMaterial
          color="#aebbc9"
          metalness={0.5}
        />
      </mesh>

      {/* BODY */}
      <mesh position={[0, 0.05, 0]} scale={[0.75, 1, 0.55]}>
        <capsuleGeometry args={[0.22, 0.35, 8, 20]} />
        <meshPhysicalMaterial
          color="#f5f7fa"
          roughness={0.2}
          metalness={0.05}
          clearcoat={1}
        />
      </mesh>

      {/* CHEST LIGHT */}
      <mesh position={[0, 0.12, 0.13]}>
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshBasicMaterial color="#00dfff" />
      </mesh>

      {/* LEFT ARM */}
      <group ref={leftArm} position={[-0.25, 0.25, 0]}>
        <mesh position={[0, -0.17, 0]}>
          <capsuleGeometry args={[0.075, 0.25, 8, 16]} />
          <meshPhysicalMaterial
            color="#f5f7fa"
            clearcoat={1}
          />
        </mesh>

        <mesh position={[0, -0.34, 0]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color="#c8d3df" />
        </mesh>
      </group>

      {/* RIGHT ARM */}
      <group ref={rightArm} position={[0.25, 0.25, 0]}>
        <mesh position={[0, -0.17, 0]}>
          <capsuleGeometry args={[0.075, 0.25, 8, 16]} />
          <meshPhysicalMaterial
            color="#f5f7fa"
            clearcoat={1}
          />
        </mesh>

        <mesh position={[0, -0.34, 0]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color="#c8d3df" />
        </mesh>
      </group>

      {/* LEFT LEG */}
      <group ref={leftLeg} position={[-0.12, -0.22, 0]}>
        <mesh position={[0, -0.17, 0]}>
          <capsuleGeometry args={[0.085, 0.22, 8, 16]} />
          <meshPhysicalMaterial
            color="#dce4ec"
            clearcoat={1}
          />
        </mesh>

        <mesh
          position={[0, -0.33, 0.06]}
          scale={[1, 0.55, 1.4]}
        >
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#899bad" />
        </mesh>
      </group>

      {/* RIGHT LEG */}
      <group ref={rightLeg} position={[0.12, -0.22, 0]}>
        <mesh position={[0, -0.17, 0]}>
          <capsuleGeometry args={[0.085, 0.22, 8, 16]} />
          <meshPhysicalMaterial
            color="#dce4ec"
            clearcoat={1}
          />
        </mesh>

        <mesh
          position={[0, -0.33, 0.06]}
          scale={[1, 0.55, 1.4]}
        >
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#899bad" />
        </mesh>
      </group>

      {/* BLUE FLIGHT LIGHT */}
      <pointLight
        position={[0, -1.1, 0]}
        color="#00aaff"
        intensity={pose === "flying" ? 2 : 0.4}
        distance={2}
      />

    </group>
  );
}

function RoamingRobot() {
  const robotRef = useRef(null);

  const position = useRef({ x: 45, y: 160 });
  const hoveredRef = useRef(false);
  const collapsedRef = useRef(false);
  const targetIndex = useRef(0);
  const sitUntil = useRef(0);
  const nextModeTime = useRef(0);
  const currentMode = useRef("walking");

  const [pose, setPose] = useState("walking");
  const [hovered, setHovered] = useState(false);
  const [message, setMessage] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const changePose = (newPose) => {
    if (currentMode.current !== newPose) {
      currentMode.current = newPose;
      setPose(newPose);
    }
  };

  useEffect(() => {
    let frame;
    let targets = [];
    let lastTargetUpdate = 0;

    const findTargets = () => {
      const elements = document.querySelectorAll(
        "h1, h2, h3, nav a, .footer-links button, .hero-tagline, .section-label"
      );

      targets = Array.from(elements)
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          const style = window.getComputedStyle(element);

          return (
            rect.width > 10 &&
            rect.height > 5 &&
            style.display !== "none" &&
            style.visibility !== "hidden"
          );
        })
        .map((element) => {
          const rect = element.getBoundingClientRect();

          return {
            x: rect.left + rect.width / 2 - 40,
            y: rect.top - 75,
          };
        });
    };

    const animate = (time) => {
      const robot = robotRef.current;

      if (!robot) {
        frame = requestAnimationFrame(animate);
        return;
      }

      if (!hoveredRef.current && !collapsedRef.current) {

        // Update heading locations
        if (time - lastTargetUpdate > 1500) {
          findTargets();
          lastTargetUpdate = time;
        }

        // Wait while sitting
        if (time >= sitUntil.current) {

          if (targets.length > 0) {
            const target =
              targets[targetIndex.current % targets.length];

            const dx = target.x - position.current.x;
            const dy = target.y - position.current.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            // Robot reaches the heading and sits
            if (distance < 10) {
              changePose("sitting");
              sitUntil.current = time + 2500;
              targetIndex.current++;
              nextModeTime.current = time + 2500;
            } else {

              // Switch between flying and walking
              if (time >= nextModeTime.current) {
                const nextMode =
                  currentMode.current === "walking"
                    ? "flying"
                    : "walking";

                changePose(nextMode);
                nextModeTime.current = time + 3500;
              }

              const speed =
                currentMode.current === "flying" ? 2.5 : 1.5;

              position.current.x +=
                (dx / distance) * speed;

              position.current.y +=
                (dy / distance) * speed;
            }
          } else {
            changePose("flying");
            position.current.x += 1;
            if (position.current.x > window.innerWidth - 90) {
              position.current.x = 5;
            }
          }
        }

        // Keep robot inside browser window
        const maxX = Math.max(5, window.innerWidth - 90);
        const maxY = Math.max(90, window.innerHeight - 120);

        position.current.x = Math.max(
          5,
          Math.min(position.current.x, maxX)
        );

        position.current.y = Math.max(
          90,
          Math.min(position.current.y, maxY)
        );

        robot.style.transform =
          `translate3d(${position.current.x}px, ${position.current.y}px, 0)`;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    const refreshTargets = () => {
      lastTargetUpdate = 0;
    };

    window.addEventListener("resize", refreshTargets);
    window.addEventListener("scroll", refreshTargets, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", refreshTargets);
      window.removeEventListener("scroll", refreshTargets);
    };
  }, []);

  // Playful actions
  useEffect(() => {
    const timer = setInterval(() => {
      if (!hoveredRef.current && !collapsedRef.current) {
        if (currentMode.current === "sitting") return;

        changePose("flying");
      }
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  // Hover
  const handleEnter = () => {
    hoveredRef.current = true;
    setHovered(true);
    setMessage("Any doubt? 🤖");
    changePose("sitting");
  };

  const handleLeave = () => {
    hoveredRef.current = false;
    setHovered(false);
    setMessage("");

    if (!collapsedRef.current) {
      changePose("flying");
    }
  };

  // Double-click collapse and recover
  const handleDoubleClick = (event) => {
    event.preventDefault();

    if (collapsedRef.current) return;

    collapsedRef.current = true;
    setCollapsed(true);
    setMessage("Oops! Recovering... 🤖");

    changePose("collapsed");

    setTimeout(() => {
      collapsedRef.current = false;
      setCollapsed(false);

      setMessage(
        hoveredRef.current ? "Any doubt? 🤖" : ""
      );

      changePose(
        hoveredRef.current ? "sitting" : "flying"
      );
    }, 2000);
  };

  return (
    <div
      ref={robotRef}
      className={`mini-humanoid-robot ${
        collapsed ? "robot-collapsed" : ""
      }`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onDoubleClick={handleDoubleClick}
      role="button"
      tabIndex={0}
      aria-label="Mini humanoid robot assistant"
      onFocus={handleEnter}
      onBlur={handleLeave}
    >

      {message && (
        <div className="mini-robot-message">
          {message}
        </div>
      )}

      <div className="mini-robot-canvas">
        <Canvas
          camera={{ position: [0, 0, 4], fov: 38 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={1.6} />

          <directionalLight
            position={[3, 4, 5]}
            intensity={2.5}
          />

          <directionalLight
            position={[-3, 2, 3]}
            intensity={1.3}
            color="#b9eaff"
          />

          <pointLight
            position={[0, 1, 2]}
            color="#00aaff"
            intensity={1}
          />

          <MiniRobot pose={pose} />
        </Canvas>
      </div>
    </div>
  );
}

export default RoamingRobot;
