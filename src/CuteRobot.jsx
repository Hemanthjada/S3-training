
import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

const ROBOT_MODEL =
  "https://cdn.mint.gg/owned-artifacts/dcc8ff83edcd9511beb784b87f59a128b2ed676d96eac38b6e4a5dc5d061aa1d";

// 3D ROBOT
function RobotModel({ behavior }) {
  const { scene } = useGLTF(ROBOT_MODEL);
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;

    const t = state.clock.elapsedTime;
    const g = group.current;

    let scale = 1;
    let rotation = 0;
    let y = 0;

    switch (behavior) {
      case "dance":
        rotation = Math.sin(t * 12) * 0.45;
        y = Math.abs(Math.sin(t * 9)) * 0.55;
        break;

      case "laugh":
        rotation = Math.sin(t * 22) * 0.18;
        y = Math.abs(Math.sin(t * 15)) * 0.2;
        break;

      case "catchButterfly":
        rotation = Math.sin(t * 12) * 0.2;
        y = Math.abs(Math.sin(t * 10)) * 0.5;
        break;

      case "angry":
        rotation = Math.sin(t * 30) * 0.12;
        y = Math.abs(Math.sin(t * 15)) * 0.12;
        break;

      case "sleep":
        scale = 0.82;
        y = -0.2;
        rotation = 0.1;
        break;

      case "sneak":
        rotation = Math.sin(t * 5) * 0.2;
        y = Math.sin(t * 5) * 0.08;
        break;

      case "fall":
        rotation = 1.45;
        y = -0.55;
        scale = 0.82;
        break;

      case "kiss":
        scale = 1 + Math.sin(t * 8) * 0.08;
        rotation = Math.sin(t * 5) * 0.12;
        break;

      case "collapse":
        scale = 0.2;
        y = -0.7;
        break;

      case "shy":
        scale = 0.65;
        rotation = Math.sin(t * 5) * 0.15;
        break;

      case "dizzy":
        rotation = t * 8;
        break;

      case "jump":
        y = Math.abs(Math.sin(t * 9)) * 0.8;
        break;

      case "moonwalk":
        rotation = Math.sin(t * 5) * 0.15;
        break;

      case "hide":
        scale = 0.02;
        break;

      case "peek":
        scale = 0.8 + Math.abs(Math.sin(t * 5)) * 0.2;
        break;

      case "wave":
        rotation = Math.sin(t * 7) * 0.25;
        break;

      default:
        break;
    }

    const smooth = Math.min(1, delta * 8);

    g.scale.x += (scale - g.scale.x) * smooth;
    g.scale.y += (scale - g.scale.y) * smooth;
    g.scale.z += (scale - g.scale.z) * smooth;

    g.rotation.z += (rotation - g.rotation.z) * smooth;
    g.position.y += (y - g.position.y) * smooth;
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

export default function CuteRobot() {
  const robotRef = useRef(null);
  const butterflyRef = useRef(null);

  const position = useRef({ x: 40, y: 150 });
  const velocity = useRef({ x: 1, y: 0.6 });
  const mouse = useRef({ x: -1000, y: -1000 });

  const movementClock = useRef(0);
  const actionRef = useRef("normal");
  const hoverRef = useRef(false);
  const clickCount = useRef(0);

  const actionTimer = useRef(null);
  const clickTimer = useRef(null);
  const randomTimer = useRef(null);
  const cursorCooldown = useRef(0);
  const lastTime = useRef(0);
  const butterflyStart = useRef(0);

  const [behavior, setBehavior] = useState("normal");
  const [message, setMessage] = useState("");
  const [hovered, setHovered] = useState(false);
  const [showButterfly, setShowButterfly] = useState(false);

  // ACTION CONTROLLER
  const performAction = (name, text, duration = 2000) => {
    clearTimeout(actionTimer.current);

    actionRef.current = name;
    setBehavior(name);
    setMessage(text);

    if (name === "catchButterfly") {
      butterflyStart.current = performance.now();
      setShowButterfly(true);
    } else {
      setShowButterfly(false);
    }

    actionTimer.current = setTimeout(() => {
      actionRef.current = "normal";
      setBehavior("normal");
      setMessage("");
      setShowButterfly(false);
    }, duration);
  };

  // RANDOM ACTIONS
  const randomAction = () => {
    const actions = [
      ["dance", "LOOK AT MY DANCE! 💃", 2500],
      ["laugh", "HAHAHAHA! 😂", 2200],
      ["angry", "I'M ANGRY! 😡", 1800],
      ["sleep", "Zzz... DON'T DISTURB! 😴", 3500],
      ["sneak", "NOBODY SAW ME! 🤫", 2500],
      ["fall", "OOPS! I FELL! 🤣", 1800],
      ["kiss", "A KISS FOR YOU! 😘", 2200],
      ["jump", "WHEEEEE! 🚀", 1800],
      ["dizzy", "MY HEAD! 😵", 2000],
      ["moonwalk", "MOONWALK! 🕺", 2500],
      ["wave", "HELLO FRIEND! 👋", 2000],
      ["hide", "YOU CAN'T FIND ME! 🙈", 1600],
      ["peek", "PEEKABOO! 👀", 2200],
      ["catchButterfly", "A BUTTERFLY! LET ME CATCH IT! 🦋", 4000],
    ];

    const selected =
      actions[Math.floor(Math.random() * actions.length)];

    performAction(selected[0], selected[1], selected[2]);
  };

  // RANDOM ACTION TIMER
  useEffect(() => {
    let cancelled = false;

    const schedule = () => {
      randomTimer.current = setTimeout(() => {
        if (cancelled) return;

        if (!hoverRef.current && actionRef.current === "normal") {
          randomAction();
        }

        schedule();
      }, 7000 + Math.random() * 5000);
    };

    schedule();

    return () => {
      cancelled = true;
      clearTimeout(randomTimer.current);
      clearTimeout(actionTimer.current);
      clearTimeout(clickTimer.current);
    };
  }, []);

  // MOUSE POSITION
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current = {
        x: event.clientX,
        y: event.clientY,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // SCROLL CELEBRATION
  useEffect(() => {
    let celebrated = false;

    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 30;

      if (atBottom && !celebrated && actionRef.current === "normal") {
        celebrated = true;
        performAction("dance", "YOU REACHED THE BOTTOM! 🎉", 2500);
      }

      if (!atBottom) celebrated = false;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ROBOT AND BUTTERFLY ANIMATION
  useEffect(() => {
    let frame;

    const animate = (time) => {
      if (!lastTime.current) lastTime.current = time;

      const delta = Math.min(
        (time - lastTime.current) / 1000,
        0.04
      );

      lastTime.current = time;

      const robot = robotRef.current;
      const butterfly = butterflyRef.current;

      if (robot) {
        const p = position.current;
        const v = velocity.current;
        const m = mouse.current;

        const width = robot.offsetWidth || 165;
        const height = robot.offsetHeight || 185;

        const maxX = Math.max(0, window.innerWidth - width);
        const maxY = Math.max(0, window.innerHeight - height);

        const action = actionRef.current;

        // 5 SECONDS MOVING + 1 SECOND STOPPING
        movementClock.current += delta;

        if (movementClock.current >= 6) {
          movementClock.current %= 6;
        }

        const shouldStop = movementClock.current >= 5;

        if (action === "catchButterfly") {
          const elapsed = (time - butterflyStart.current) / 1000;

          let butterflyX;
          let butterflyY;

          if (elapsed < 3.2) {
            // Butterfly flutters around the robot
            butterflyX =
              p.x + 100 + Math.sin(elapsed * 7) * 100;

            butterflyY =
              p.y - 30 + Math.cos(elapsed * 8) * 75;

            // Robot chases the butterfly
            p.x += (butterflyX - p.x - 50) * delta * 1.5;
            p.y += (butterflyY - p.y - 40) * delta * 1.5;
          } else {
            // Butterfly escapes quickly!
            const escapeTime = elapsed - 3.2;

            butterflyX =
              p.x + 100 + escapeTime * 650;

            butterflyY =
              p.y - 50 - escapeTime * 350;

            // Robot makes one final jump
            p.y -= Math.sin(escapeTime * 8) * 90 * delta;
          }

          if (butterfly) {
            butterfly.style.transform =
              `translate3d(${butterflyX}px, ${butterflyY}px, 0)`;

            butterfly.style.opacity =
              elapsed > 3.2
                ? String(Math.max(0, 1 - (elapsed - 3.2) / 0.7))
                : "1";
          }
        } else if (!hoverRef.current) {
          if (action === "runaway") {
            const dx = p.x + width / 2 - m.x;
            const dy = p.y + height / 2 - m.y;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;

            p.x += (dx / distance) * 300 * delta;
            p.y += (dy / distance) * 300 * delta;
          } else if (action === "follow") {
            p.x += (m.x - width / 2 - p.x) * delta * 1.5;
            p.y += (m.y - height / 2 - p.y) * delta * 1.5;
          } else if (action === "sneak") {
            p.x += v.x * 35 * delta;
            p.y += Math.sin(time / 250) * 15 * delta;
          } else if (action === "normal" && !shouldStop) {
            p.x += v.x * 90 * delta;
            p.y += v.y * 65 * delta;

            // Run away when the mouse gets close
            cursorCooldown.current -= delta;

            const dx = p.x + width / 2 - m.x;
            const dy = p.y + height / 2 - m.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 115 && cursorCooldown.current <= 0) {
              cursorCooldown.current = 4;

              performAction(
                "runaway",
                "CATCH ME IF YOU CAN! 😜",
                1300
              );
            }
          }
        }

        // SCREEN BOUNDARIES
        if (p.x <= 0 || p.x >= maxX) {
          v.x *= -1;
          p.x = Math.max(0, Math.min(p.x, maxX));
        }

        if (p.y <= 0 || p.y >= maxY) {
          v.y *= -1;
          p.y = Math.max(0, Math.min(p.y, maxY));
        }

        // RANDOM DIRECTION CHANGES
        if (Math.random() < 0.004) {
          v.x = Math.random() > 0.5 ? 1 : -1;
          v.y = Math.random() > 0.5 ? 0.7 : -0.7;
        }

        robot.style.transform =
          `translate3d(${p.x}px, ${p.y}px, 0)`;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  // HOVER
  const handleMouseEnter = () => {
    hoverRef.current = true;
    setHovered(true);
    setMessage("ANY DOUBT? 🤖");
  };

  const handleMouseLeave = () => {
    hoverRef.current = false;
    setHovered(false);
    setMessage("");
  };

  // SINGLE / DOUBLE / TRIPLE CLICK
  const handleClick = () => {
    clickCount.current += 1;
    clearTimeout(clickTimer.current);

    clickTimer.current = setTimeout(() => {
      const count = clickCount.current;
      clickCount.current = 0;

      if (count >= 3) {
        performAction("shy", "DON'T LOOK AT ME! 🥺", 3000);
      } else if (count === 2) {
        performAction("collapse", "I'M SO SMALL! 😭", 2000);
      } else {
        performAction("dance", "HEHE! 😜", 1500);
      }
    }, 350);
  };

  return (
    <>
      <div
        ref={robotRef}
        className={`cute-robot ${hovered ? "robot-hovered" : ""}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Interactive floating robot"
      >
        {message && (
          <div className="cute-robot-message">
            {message}
          </div>
        )}

        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 4, 5]} intensity={2} />
          <pointLight
            position={[-3, 2, 3]}
            intensity={1}
            color="#00cfff"
          />

          <RobotModel behavior={behavior} />
        </Canvas>
      </div>

      {showButterfly && (
        <div
          ref={butterflyRef}
          className="robot-butterfly"
          aria-hidden="true"
        >
          🦋
        </div>
      )}
    </>
  );
}

useGLTF.preload(ROBOT_MODEL);
