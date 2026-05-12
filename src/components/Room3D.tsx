import { Canvas, useFrame, ThreeEvent, type ThreeElements } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html, RoundedBox, Text } from "@react-three/drei";
import { useEffect, useRef, Suspense, useState, type ComponentProps, type ReactNode } from "react";
import * as THREE from "three";

export type HotspotKey = "about" | "work" | "stack" | "contact" | "achievements";

/* ---------- Palette ---------- */
const C = {
  floor: "#e8d9c0",
  rug: "#c9f253",
  wallA: "#f3ece0",
  wallB: "#e6dcc8",
  wood: "#8a5a3b",
  woodDark: "#5a3a24",
  desk: "#caa37a",
  chair: "#c9f253",
  chairDark: "#1a1a1a",
  pcBlack: "#16181c",
  screen: "#0d1117",
  bed: "#dfe7ea",
  pillow: "#c9f253",
  blanket: "#e89441",
  plantPot: "#b85b3a",
  plant: "#3d8b3d",
  shelf: "#a87752",
  book1: "#c9f253",
  book2: "#e89441",
  book3: "#1a1a1a",
  book4: "#dfe7ea",
  cabinet: "#d4b48c",
  lampShade: "#fff2c4",
  poster: "#c9f253",
  carpet: "#2a2622",
  phone: "#1a1a1a",
  frame: "#2a1f17",
  skin: "#e9b591",
  hair: "#231a14",
  shirt: "#c9f253",
  pants: "#1f242b",
  shoe: "#0e1013",
};

const CAT_POSITION: [number, number, number] = [3.05, 0.69, -2.08];

function getVietnamTime() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    hours: get("hour") % 24,
    minutes: get("minute"),
    seconds: get("second"),
  };
}

function ClockHand({
  length,
  width,
  angle,
  color,
  z = 0.06,
}: {
  length: number;
  width: number;
  angle: number;
  color: string;
  z?: number;
}) {
  return (
    <mesh
      position={[Math.sin(angle) * length * 0.5, Math.cos(angle) * length * 0.5, z]}
      rotation={[0, 0, -angle]}
    >
      <boxGeometry args={[width, length, 0.012]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function VietnamClock() {
  const [time, setTime] = useState(getVietnamTime);
  const [showTime, setShowTime] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getVietnamTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const hourAngle = ((time.hours % 12) + time.minutes / 60) * ((Math.PI * 2) / 12);
  const minuteAngle = (time.minutes + time.seconds / 60) * ((Math.PI * 2) / 60);
  const secondAngle = time.seconds * ((Math.PI * 2) / 60);
  const label = `${String(time.hours).padStart(2, "0")}:${String(time.minutes).padStart(2, "0")}:${String(
    time.seconds,
  ).padStart(2, "0")} UTC+7`;

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        setShowTime((value) => !value);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.06, 48]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.29, 0.32, 48]} />
        <meshBasicMaterial color={C.woodDark} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const isQuarter = i % 3 === 0;
        return (
          <mesh
            key={`tick-${i}`}
            position={[Math.sin(a) * 0.25, Math.cos(a) * 0.25, 0.055]}
            rotation={[0, 0, -a]}
          >
            <boxGeometry args={[isQuarter ? 0.026 : 0.014, isQuarter ? 0.07 : 0.04, 0.01]} />
            <meshBasicMaterial color="#1a1a1a" />
          </mesh>
        );
      })}
      <ClockHand length={0.13} width={0.028} angle={hourAngle} color="#1a1a1a" />
      <ClockHand length={0.22} width={0.018} angle={minuteAngle} color="#1a1a1a" z={0.065} />
      <ClockHand length={0.24} width={0.008} angle={secondAngle} color="#e89441" z={0.075} />
      <mesh position={[0, 0, 0.085]}>
        <sphereGeometry args={[0.026, 16, 12]} />
        <meshStandardMaterial color="#c9f253" emissive="#c9f253" emissiveIntensity={0.7} />
      </mesh>
      {showTime && (
        <Html
          center
          distanceFactor={5}
          position={[0, -0.48, 0.15]}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 11,
              letterSpacing: 1.2,
              padding: "6px 9px",
              background: "#0d1117",
              color: "#c9f253",
              border: "1px solid #c9f253",
              borderRadius: 4,
              whiteSpace: "nowrap",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
          >
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}
const BOOKSHELF_POSITION: [number, number, number] = [-5.4, 0, -5.4];
const BOOKSHELF_ROTATION: [number, number, number] = [0, Math.PI / 4, 0];

/* ---------- Helpers ---------- */
type BoxProps = Omit<ThreeElements["mesh"], "args"> & {
  args: [number, number, number];
  color: string;
};

type RBoxProps = ComponentProps<typeof RoundedBox> & {
  color: string;
};

function Box({ args, position, rotation, color, ...rest }: BoxProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow {...rest}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}
function RBox({ args, position, rotation, color, radius = 0.05, ...rest }: RBoxProps) {
  return (
    <RoundedBox
      args={args}
      radius={radius}
      smoothness={4}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
      {...rest}
    >
      <meshStandardMaterial color={color} roughness={0.8} />
    </RoundedBox>
  );
}

/* ---------- Hotspot wrapper ---------- */
function Hotspot({
  children,
  onSelect,
  hotspot,
  label,
  scale = 1.05,
  labelOffset = [0, 1.2, 0] as [number, number, number],
}: {
  children: ReactNode;
  onSelect: (k: HotspotKey) => void;
  hotspot: HotspotKey;
  label: string;
  scale?: number;
  labelOffset?: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useFrame(() => {
    if (!ref.current) return;
    const t = hovered ? scale : 1;
    ref.current.scale.lerp(new THREE.Vector3(t, t, t), 0.18);
  });
  return (
    <group
      ref={ref}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(hotspot);
      }}
    >
      {children}
      {hovered && (
        <Html
          center
          distanceFactor={6}
          position={labelOffset}
          style={{ pointerEvents: "none" }}
          zIndexRange={[100, 0]}
        >
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 11,
              letterSpacing: 2,
              textTransform: "uppercase",
              padding: "6px 10px",
              background: "#0d1117",
              color: "#c9f253",
              border: "1px solid #c9f253",
              borderRadius: 4,
              whiteSpace: "nowrap",
              boxShadow: "0 6px 24px rgba(0,0,0,0.4)",
            }}
          >
            ▸ {label}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------- Walls & floor ---------- */
function Shell({ onSelect }: { onSelect: (k: HotspotKey) => void }) {
  const W = 6;
  const H = 4;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[W * 2, W * 2]} />
        <meshStandardMaterial color={C.floor} roughness={0.95} />
      </mesh>
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -W + 0.8 + i * 1.6]}>
          <planeGeometry args={[W * 2, 0.02]} />
          <meshBasicMaterial color="#c9b89a" />
        </mesh>
      ))}
      <Box args={[W * 2, H, 0.2]} position={[0, H / 2, -W]} color={C.wallA} />
      <Box args={[0.2, H, W * 2]} position={[-W, H / 2, 0]} color={C.wallB} />
      {/* Wall trim */}
      <Box args={[W * 2, 0.18, 0.05]} position={[0, 0.09, -W + 0.13]} color={C.wood} />
      <Box args={[0.05, 0.18, W * 2]} position={[-W + 0.13, 0.09, 0]} color={C.wood} />
      {/* Crown molding */}
      <Box args={[W * 2, 0.08, 0.04]} position={[0, H - 0.05, -W + 0.12]} color="#fff" />
      <Box args={[0.04, 0.08, W * 2]} position={[-W + 0.12, H - 0.05, 0]} color="#fff" />

      {/* Window — back wall */}
      <group position={[-2.6, 2.4, -W + 0.11]}>
        <Box args={[1.8, 1.4, 0.05]} color="#a8d8e8" />
        <Box args={[1.95, 1.55, 0.08]} position={[0, 0, -0.02]} color={C.woodDark} />
        <Box args={[0.05, 1.4, 0.06]} color={C.woodDark} />
        <Box args={[1.8, 0.05, 0.06]} color={C.woodDark} />
        <pointLight position={[0, 0, 1]} intensity={0.5} color="#fff2c4" distance={5} />
      </group>

      {/* Window — left wall */}
      <group position={[-W + 0.11, 2.4, -2]} rotation={[0, Math.PI / 2, 0]}>
        <Box args={[1.8, 1.4, 0.05]} color="#a8d8e8" />
        <Box args={[1.95, 1.55, 0.08]} position={[0, 0, -0.02]} color={C.woodDark} />
        <Box args={[0.05, 1.4, 0.06]} color={C.woodDark} />
        <Box args={[1.8, 0.05, 0.06]} color={C.woodDark} />
        <pointLight position={[0, 0, 1]} intensity={0.5} color="#fff2c4" distance={5} />
      </group>

      {/* Wall clock - Vietnam time */}
      <group position={[4.6, 2.6, -W + 0.12]}>
        <VietnamClock />
      </group>
      {/* Painting — left wall, front empty area */}
      <group position={[-W + 0.11, 2.2, 0.4]} rotation={[0, Math.PI / 2, 0]}>
        <Box args={[1.4, 1.1, 0.06]} color={C.frame} />
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.25, 0.95]} />
          <meshStandardMaterial color="#f4d9a8" />
        </mesh>
        <mesh position={[-0.25, 0.05, 0.045]}>
          <circleGeometry args={[0.22, 32]} />
          <meshStandardMaterial color="#e89441" />
        </mesh>
        <mesh position={[0.2, -0.1, 0.045]}>
          <planeGeometry args={[0.5, 0.35]} />
          <meshStandardMaterial color="#c9f253" />
        </mesh>
        <mesh position={[0.05, 0.3, 0.045]}>
          <planeGeometry args={[0.7, 0.04]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>

      {/* Poster on left wall — ABOUT (uses 3D Text, no html bleed) */}

      <Hotspot onSelect={onSelect} hotspot="about" label="about me" labelOffset={[0, 1, 0]}>
        <group position={[-W + 0.11, 2.2, 2.6]} rotation={[0, Math.PI / 2, 0]}>
          <Box args={[1.2, 1.6, 0.04]} color={C.pcBlack} />
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[1.05, 1.45]} />
            <meshStandardMaterial color={C.poster} />
          </mesh>
          <Text
            position={[0, 0.15, 0.05]}
            fontSize={0.22}
            color="#0a0a0a"
            anchorX="center"
            anchorY="middle"
            fontWeight={900}
          >
            SHIP IT
          </Text>
          <Text
            position={[0, -0.15, 0.05]}
            fontSize={0.07}
            color="#0a0a0a"
            anchorX="center"
            letterSpacing={0.3}
          >
            // ABOUT ME
          </Text>
          <Text
            position={[0, -0.5, 0.05]}
            fontSize={0.05}
            color="#0a0a0a"
            anchorX="center"
            maxWidth={0.9}
            textAlign="center"
          >
            backend developer{"\n"}java / spring boot / aws
          </Text>
        </group>
      </Hotspot>

      {/* Picture frame on back wall — ACHIEVEMENTS */}
      <Hotspot
        onSelect={onSelect}
        hotspot="achievements"
        label="achievements"
        labelOffset={[0, 0.9, 0]}
      >
        <group position={[2.2, 2.4, -W + 0.12]}>
          <Box args={[1.6, 1.2, 0.06]} color={C.frame} />
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[1.45, 1.05]} />
            <meshStandardMaterial color="#fff" />
          </mesh>
          <Text
            position={[0, 0.4, 0.05]}
            fontSize={0.06}
            color="#888"
            anchorX="center"
            letterSpacing={0.2}
          >
            // 2021 - 2026
          </Text>
          <Text
            position={[0, 0.27, 0.05]}
            fontSize={0.13}
            color="#1a1a1a"
            anchorX="center"
            fontWeight={900}
          >
            GROWTH
          </Text>
          <Text
            position={[0, -0.05, 0.05]}
            fontSize={0.06}
            color="#1a1a1a"
            anchorX="center"
            textAlign="center"
            lineHeight={1.6}
            maxWidth={1.3}
          >
            HUTECH Software Engineering{"\n"}GPA 3.48{"\n"}AWS FCJ Trainee{"\n"}Backend Development
          </Text>
        </group>
      </Hotspot>

      {/* String lights along back wall */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = -5.5 + i * 1;
        const y = 3.5 + Math.sin(i * 0.8) * 0.15;
        return (
          <group key={i} position={[x, y, -W + 0.15]}>
            <mesh>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial color="#ffe9a8" emissive="#ffe9a8" emissiveIntensity={1.5} />
            </mesh>
            <pointLight intensity={0.15} distance={1.2} color="#ffe9a8" />
          </group>
        );
      })}
    </group>
  );
}

/* ---------- Rug ---------- */
function Rug() {
  return (
    <group position={[0.6, 0.005, 1.2]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.2, 2.4]} />
        <meshStandardMaterial color={C.carpet} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <ringGeometry args={[0.6, 0.9, 64]} />
        <meshStandardMaterial color={C.rug} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color={C.rug} />
      </mesh>
    </group>
  );
}

/* ---------- Monitor screen (now drei <Text> on a plane, occluded by monitor) ---------- */
function MonitorScreen() {
  const [t, setT] = useState(0);
  useFrame((_, dt) => setT((v) => v + dt));
  const lines = [
    "$ portfolio --launch",
    "-> booting backend workspace...",
    "-> loading projects [3]",
    "+ Ecommerce Backend",
    "+ AWS Cost Automation",
    "+ 3D Portfolio",
    "| click monitor",
  ];
  const visible = Math.min(lines.length, Math.floor(t * 1.4));
  const cursor = Math.floor(t * 2) % 2 === 0;
  return (
    <group position={[0, 0.7, 0.05]}>
      <mesh>
        <planeGeometry args={[1.28, 0.76]} />
        <meshStandardMaterial color="#0d1117" emissive="#0d1117" emissiveIntensity={0.4} />
      </mesh>
      <Text
        position={[-0.6, 0.32, 0.01]}
        fontSize={0.05}
        color="#7d8590"
        anchorX="left"
        anchorY="top"
      >
        // terminal - tuong@backend
      </Text>
      {lines.slice(0, visible).map((l, i) => (
        <Text
          key={i}
          position={[-0.6, 0.22 - i * 0.075, 0.01]}
          fontSize={0.055}
          color={l.startsWith("+") ? "#c9f253" : "#e6edf3"}
          anchorX="left"
          anchorY="top"
        >
          {l}
        </Text>
      ))}
      {visible < lines.length && cursor && (
        <Text
          position={[-0.6, 0.22 - visible * 0.075, 0.01]}
          fontSize={0.055}
          color="#c9f253"
          anchorX="left"
          anchorY="top"
        >
          |
        </Text>
      )}
      {/* screen glow */}
      <pointLight position={[0, 0, 0.6]} intensity={0.6} distance={2.4} color="#9fd8ff" />
    </group>
  );
}

/* ---------- Desk Setup ---------- */
function DeskSetup({ onSelect }: { onSelect: (k: HotspotKey) => void }) {
  return (
    <group position={[-2.2, 0, -2.4]}>
      <RBox args={[3.2, 0.1, 1.4]} position={[0, 1.05, 0]} color={C.desk} radius={0.03} />
      {[
        [-1.5, -0.6],
        [1.5, -0.6],
        [-1.5, 0.6],
        [1.5, 0.6],
      ].map(([x, z], i) => (
        <Box key={i} args={[0.08, 1.0, 0.08]} position={[x, 0.5, z]} color={C.woodDark} />
      ))}
      {/* Open under-desk shelf with books */}
      <group position={[1, 0.5, 0]}>
        {/* outer frame */}
        <Box args={[1, 0.04, 1.2]} position={[0, 0.25, 0]} color={C.shelf} />
        <Box args={[1, 0.04, 1.2]} position={[0, -0.25, 0]} color={C.shelf} />
        <Box args={[0.04, 0.5, 1.2]} position={[-0.48, 0, 0]} color={C.shelf} />
        <Box args={[0.04, 0.5, 1.2]} position={[0.48, 0, 0]} color={C.shelf} />
        <Box args={[1, 0.04, 1.2]} position={[0, 0, 0]} color={C.shelf} />
        {/* back panel */}
        <Box args={[1, 0.5, 0.04]} position={[0, 0, -0.58]} color={C.woodDark} />
        {/* upper row: vertical books */}
        {Array.from({ length: 7 }).map((_, i) => {
          const colors = [C.book1, C.book2, C.book3, C.book4, "#7a4c8a", "#4ea3c9"];
          const h = 0.18 + (i % 3) * 0.02;
          return (
            <Box
              key={`u${i}`}
              args={[0.1, h, 0.22]}
              position={[-0.4 + i * 0.13, 0.13 + (h - 0.2) / 2, -0.1]}
              color={colors[i % colors.length]}
            />
          );
        })}
        {/* lower row: leaning books + horizontal stack */}
        {Array.from({ length: 4 }).map((_, i) => (
          <Box
            key={`l${i}`}
            args={[0.09, 0.18, 0.22]}
            position={[-0.4 + i * 0.11, -0.13, -0.15]}
            rotation={[0, 0, -0.18]}
            color={[C.book2, C.book3, C.book1, C.book4][i]}
          />
        ))}
        {/* horizontal stack of 3 */}
        <group position={[0.25, -0.2, -0.15]}>
          <Box args={[0.34, 0.05, 0.22]} color={C.book3} />
          <Box args={[0.32, 0.05, 0.21]} position={[0, 0.05, 0.005]} color={C.book2} />
          <Box args={[0.3, 0.05, 0.2]} position={[0.005, 0.1, -0.005]} color={C.book1} />
        </group>
        {/* small plant on top */}
        <group position={[-0.3, 0.32, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.06, 0.1, 16]} />
            <meshStandardMaterial color={C.plantPot} />
          </mesh>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.04, 0.12, Math.sin(a) * 0.04]}
                rotation={[Math.random() * 0.4, 0, Math.random() * 0.4 - 0.2]}
              >
                <coneGeometry args={[0.025, 0.18, 5]} />
                <meshStandardMaterial color={C.plant} />
              </mesh>
            );
          })}
        </group>
        {/* trinket */}
        <mesh position={[0.3, 0.34, 0]} castShadow>
          <boxGeometry args={[0.12, 0.08, 0.12]} />
          <meshStandardMaterial color={C.rug} emissive={C.rug} emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Monitor — WORK */}
      <Hotspot onSelect={onSelect} hotspot="work" label="open projects" labelOffset={[0, 1.4, 0]}>
        <group position={[-0.4, 1.1, -0.3]}>
          <Box args={[0.1, 0.04, 0.4]} position={[0, 0.04, 0]} color={C.pcBlack} />
          <Box args={[0.06, 0.4, 0.06]} position={[0, 0.26, 0]} color={C.pcBlack} />
          <RBox args={[1.4, 0.85, 0.08]} position={[0, 0.7, 0]} color={C.pcBlack} radius={0.03} />
          <MonitorScreen />
        </group>
      </Hotspot>

      {/* Phone — CONTACT */}
      <Hotspot onSelect={onSelect} hotspot="contact" label="contact me" labelOffset={[0, 0.5, 0]}>
        <group position={[0.5, 1.115, 0.15]} rotation={[0, 0.3, 0]}>
          <RBox args={[0.18, 0.02, 0.34]} color={C.phone} radius={0.03} />
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.15, 0.3]} />
            <meshStandardMaterial color="#c9f253" emissive="#c9f253" emissiveIntensity={0.5} />
          </mesh>
          <Text
            position={[0, 0.014, -0.08]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.04}
            color="#0a0a0a"
            anchorX="center"
          >
            CALL ME
          </Text>
          <Text
            position={[0, 0.014, 0.04]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.05}
            color="#0a0a0a"
            anchorX="center"
          >
            tuonghutnh@gmail.com
          </Text>
        </group>
      </Hotspot>

      {/* Keyboard */}
      <RBox args={[0.9, 0.04, 0.3]} position={[-0.4, 1.13, 0.4]} color="#1a1a1a" radius={0.01} />
      <RBox args={[0.12, 0.04, 0.18]} position={[0.25, 1.13, 0.45]} color="#1a1a1a" radius={0.04} />

      {/* Mug */}
      <group position={[0.95, 1.16, -0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.09, 0.07, 0.16, 24]} />
          <meshStandardMaterial color={C.rug} />
        </mesh>
        <mesh position={[0, 0.085, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.005, 24]} />
          <meshStandardMaterial color="#3a2a18" />
        </mesh>
        {/* steam */}
        <Steam />
      </group>

      {/* Books — STACK */}
      <Hotspot onSelect={onSelect} hotspot="stack" label="my stack" labelOffset={[0, 0.6, 0]}>
        <group position={[1.3, 1.18, -0.4]}>
          <Box args={[0.5, 0.06, 0.35]} color={C.book1} />
          <Box args={[0.48, 0.06, 0.34]} position={[0.01, 0.06, 0.01]} color={C.book2} />
          <Box args={[0.46, 0.06, 0.33]} position={[-0.01, 0.12, -0.01]} color={C.book3} />
        </group>
      </Hotspot>
    </group>
  );
}

function Steam() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = 0.2 + ((t * 0.3) % 0.4);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - ((t * 0.3) % 0.4) / 0.4);
  });
  return (
    <mesh ref={ref} position={[0, 0.2, 0]}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
    </mesh>
  );
}

/* ---------- Chair ---------- */
function Chair() {
  return (
    <group position={[-2, 0, -1]} rotation={[0, -0.2, 0]}>
      <RBox args={[0.7, 0.1, 0.7]} position={[0, 0.6, 0]} color={C.chair} radius={0.06} />
      <RBox args={[0.7, 0.9, 0.1]} position={[0, 1.1, 0.32]} color={C.chair} radius={0.06} />
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
        <meshStandardMaterial color={C.chairDark} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <Box
            key={i}
            args={[0.3, 0.05, 0.05]}
            position={[Math.cos(a) * 0.2, 0.05, Math.sin(a) * 0.2]}
            rotation={[0, -a, 0]}
            color={C.chairDark}
          />
        );
      })}
    </group>
  );
}

/* ---------- Developer Person (sitting, typing) ---------- */
function Developer({ onSelect }: { onSelect: (k: HotspotKey) => void }) {
  const head = useRef<THREE.Group>(null);
  const lArm = useRef<THREE.Group>(null);
  const rArm = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.6) * 0.08;
      head.current.position.y = 1.55 + Math.sin(t * 1.2) * 0.005;
    }
    if (torso.current) torso.current.rotation.x = Math.sin(t * 0.8) * 0.015;
    if (lArm.current) lArm.current.rotation.x = -1.1 + Math.sin(t * 6) * 0.08;
    if (rArm.current) rArm.current.rotation.x = -1.1 + Math.sin(t * 6 + 1.5) * 0.08;
  });

  return (
    <Hotspot
      onSelect={onSelect}
      hotspot="about"
      label="that's me ✦"
      labelOffset={[0, 2, 0]}
      scale={1.03}
    >
      <group position={[-2, 0, -1]} rotation={[0, -0.2, 0]}>
        {/* hips */}
        <RBox args={[0.44, 0.2, 0.42]} position={[0, 0.73, 0.02]} color={C.pants} radius={0.08} />
        {/* upper legs (going forward toward desk = -z relative) */}
        <RBox
          args={[0.17, 0.18, 0.52]}
          position={[-0.12, 0.66, -0.22]}
          rotation={[0.1, 0, -0.08]}
          color={C.pants}
          radius={0.06}
        />
        <RBox
          args={[0.17, 0.18, 0.52]}
          position={[0.12, 0.66, -0.22]}
          rotation={[0.1, 0, 0.08]}
          color={C.pants}
          radius={0.06}
        />
        {/* lower legs */}
        <RBox
          args={[0.14, 0.46, 0.16]}
          position={[-0.11, 0.36, -0.42]}
          rotation={[-0.08, 0, 0.02]}
          color={C.pants}
          radius={0.05}
        />
        <RBox
          args={[0.14, 0.46, 0.16]}
          position={[0.11, 0.36, -0.42]}
          rotation={[-0.08, 0, -0.02]}
          color={C.pants}
          radius={0.05}
        />
        {/* shoes */}
        <RBox
          args={[0.2, 0.08, 0.32]}
          position={[-0.11, 0.06, -0.54]}
          rotation={[0.04, 0, 0.02]}
          color={C.shoe}
          radius={0.04}
        />
        <RBox
          args={[0.2, 0.08, 0.32]}
          position={[0.11, 0.06, -0.54]}
          rotation={[0.04, 0, -0.02]}
          color={C.shoe}
          radius={0.04}
        />

        {/* torso */}
        <group ref={torso} position={[0, 0.82, -0.02]} rotation={[0.08, 0, 0]}>
          <RBox args={[0.54, 0.58, 0.34]} position={[0, 0.29, 0]} color={C.shirt} radius={0.1} />
          <RBox
            args={[0.38, 0.16, 0.12]}
            position={[0, 0.03, 0.06]}
            color={C.shirt}
            radius={0.06}
          />
          {/* hoodie strings */}
          <Box args={[0.02, 0.18, 0.02]} position={[-0.05, 0.45, 0.16]} color="#0a0a0a" />
          <Box args={[0.02, 0.18, 0.02]} position={[0.05, 0.45, 0.16]} color="#0a0a0a" />

          {/* arms — shoulder pivots, forearm reaches forward to keyboard */}
          <group position={[-0.27, 0.42, 0]}>
            <group ref={lArm}>
              {/* upper arm */}
              <RBox
                args={[0.13, 0.13, 0.3]}
                position={[0, 0, -0.13]}
                color={C.shirt}
                radius={0.05}
              />
              {/* forearm */}
              <RBox
                args={[0.12, 0.12, 0.34]}
                position={[0, -0.05, -0.4]}
                color={C.skin}
                radius={0.05}
              />
              {/* hand */}
              <RBox
                args={[0.12, 0.06, 0.12]}
                position={[0, -0.05, -0.6]}
                color={C.skin}
                radius={0.03}
              />
            </group>
          </group>
          <group position={[0.27, 0.42, 0]}>
            <group ref={rArm}>
              <RBox
                args={[0.13, 0.13, 0.3]}
                position={[0, 0, -0.13]}
                color={C.shirt}
                radius={0.05}
              />
              <RBox
                args={[0.12, 0.12, 0.34]}
                position={[0, -0.05, -0.4]}
                color={C.skin}
                radius={0.05}
              />
              <RBox
                args={[0.12, 0.06, 0.12]}
                position={[0, -0.05, -0.6]}
                color={C.skin}
                radius={0.03}
              />
            </group>
          </group>

          {/* neck */}
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 0.1, 12]} />
            <meshStandardMaterial color={C.skin} />
          </mesh>
        </group>

        {/* head — face on -z (forward, toward desk) */}
        <group ref={head} position={[0, 1.56, 0.02]} rotation={[0, 0, 0]}>
          <RBox args={[0.34, 0.38, 0.34]} color={C.skin} radius={0.13} />
          {/* chin/jaw shadow */}
          <RBox
            args={[0.2, 0.06, 0.08]}
            position={[0, -0.18, -0.02]}
            color={C.skin}
            radius={0.04}
          />
          {/* === FULL HAIR (mushroom/k-pop style, no bald spots) === */}
          {/* main dome — sphere bigger than head, sliced flat at bottom */}
          <mesh position={[0, 0.06, 0]} castShadow>
            <sphereGeometry args={[0.235, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* back/nape extension covering down to neck */}
          <mesh position={[0, -0.02, 0.05]} castShadow>
            <sphereGeometry args={[0.225, 28, 20, 0, Math.PI, Math.PI * 0.25, Math.PI * 0.55]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* sideburns — cover temples/ears so no skin shows on sides */}
          <mesh position={[-0.19, -0.02, 0]} castShadow>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          <mesh position={[0.19, -0.02, 0]} castShadow>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* front bangs — soft fringe sweeping over forehead */}
          <mesh position={[0, 0.13, -0.17]} rotation={[0.35, 0, 0]} castShadow>
            <sphereGeometry args={[0.18, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* side bang strand sweeping across brow */}
          <mesh position={[-0.06, 0.1, -0.2]} rotation={[0.4, 0.2, 0.25]} castShadow>
            <sphereGeometry args={[0.11, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* small back tuft (cowlick) */}
          <mesh position={[0.05, 0.18, 0.14]} rotation={[-0.3, 0, 0.2]} castShadow>
            <sphereGeometry args={[0.08, 14, 12]} />
            <meshStandardMaterial color={C.hair} roughness={0.75} />
          </mesh>
          {/* eyes */}
          <mesh position={[-0.07, 0.02, -0.16]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          <mesh position={[0.07, 0.02, -0.16]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          {/* glasses */}
          <mesh position={[-0.07, 0.02, -0.17]}>
            <torusGeometry args={[0.045, 0.008, 8, 24]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.4} roughness={0.4} />
          </mesh>
          <mesh position={[0.07, 0.02, -0.17]}>
            <torusGeometry args={[0.045, 0.008, 8, 24]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.4} roughness={0.4} />
          </mesh>
          <Box args={[0.05, 0.008, 0.008]} position={[0, 0.02, -0.17]} color="#1a1a1a" />
          {/* nose */}
          <mesh position={[0, -0.02, -0.175]}>
            <sphereGeometry args={[0.018, 10, 10]} />
            <meshStandardMaterial color="#b9745e" />
          </mesh>
          {/* smile */}
          <Box args={[0.06, 0.008, 0.005]} position={[0, -0.08, -0.17]} color="#3a2418" />
          {/* headphones */}
          <mesh position={[0, 0.16, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.18, 0.018, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          <mesh position={[-0.17, 0.04, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          <mesh position={[0.17, 0.04, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
        </group>
      </group>
    </Hotspot>
  );
}

/* ---------- Bed ---------- */
function Bed() {
  return (
    <group position={[3.2, 0, -2.6]}>
      <Box args={[2.4, 0.4, 1.6]} position={[0, 0.2, 0]} color={C.wood} />
      <RBox args={[2.3, 0.25, 1.55]} position={[0, 0.55, 0]} color={C.bed} radius={0.05} />
      <RBox args={[2.4, 1.0, 0.15]} position={[0, 0.7, -0.78]} color={C.wood} radius={0.05} />
      <RBox args={[0.7, 0.15, 0.45]} position={[-0.6, 0.75, -0.4]} color="#fff" radius={0.08} />
      <RBox args={[0.7, 0.15, 0.45]} position={[0.4, 0.75, -0.4]} color={C.pillow} radius={0.08} />
      <RBox args={[2.3, 0.15, 0.7]} position={[0, 0.72, 0.4]} color={C.blanket} radius={0.04} />
    </group>
  );
}

/* ---------- Bookshelf ---------- */
function Bookshelf() {
  return (
    <group position={BOOKSHELF_POSITION} rotation={BOOKSHELF_ROTATION}>
      {/* back panel */}
      <Box args={[1.6, 2.4, 0.04]} position={[0, 1.2, -0.18]} color={C.woodDark} />
      {/* side panels */}
      <Box args={[0.05, 2.4, 0.4]} position={[-0.78, 1.2, 0]} color={C.shelf} />
      <Box args={[0.05, 2.4, 0.4]} position={[0.78, 1.2, 0]} color={C.shelf} />
      {/* top + bottom */}
      <Box args={[1.6, 0.05, 0.4]} position={[0, 2.42, 0]} color={C.shelf} />
      <Box args={[1.6, 0.05, 0.4]} position={[0, 0.0, 0]} color={C.shelf} />
      {/* horizontal shelves */}
      {[0.5, 1.1, 1.7].map((y, i) => (
        <Box key={i} args={[1.5, 0.05, 0.36]} position={[0, y, 0]} color={C.cabinet} />
      ))}
      {/* vertical divider per row */}
      {[0.55, 1.15, 1.75].map((y, i) => (
        <Box key={`d${i}`} args={[0.04, 0.55, 0.34]} position={[0, y + 0.27, 0]} color={C.shelf} />
      ))}
      {/* books — placed deeper inside compartments */}
      {[0.55, 1.15, 1.75].map((y, row) =>
        Array.from({ length: 8 }).map((_, i) => {
          const x = -0.65 + i * 0.18;
          // skip the column where divider sits
          if (Math.abs(x) < 0.06) return null;
          const h = 0.32 + ((i + row) % 3) * 0.06;
          const tilt = (i + row) % 5 === 4 ? -0.25 : 0;
          return (
            <Box
              key={`${row}-${i}`}
              args={[0.13, h, 0.22]}
              position={[x, y + 0.05 + h / 2, -0.02]}
              rotation={[0, 0, tilt]}
              color={[C.book1, C.book2, C.book3, C.book4, "#7a4c8a", "#4ea3c9"][(i + row) % 6]}
            />
          );
        }),
      )}
      {/* a horizontal stacked pile on top shelf */}
      <group position={[0.5, 1.78, -0.02]}>
        <Box args={[0.36, 0.06, 0.22]} color={C.book2} />
        <Box args={[0.34, 0.06, 0.21]} position={[0, 0.06, 0]} color={C.book3} />
      </group>
      <group position={[0, 2.55, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.18, 0.14, 0.25, 16]} />
          <meshStandardMaterial color={C.plantPot} />
        </mesh>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.06, 0.3 + Math.random() * 0.15, Math.sin(a) * 0.06]}
              rotation={[Math.random() * 0.4, 0, Math.random() * 0.4 - 0.2]}
              castShadow
            >
              <coneGeometry args={[0.04, 0.32, 6]} />
              <meshStandardMaterial color={C.plant} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- Floor plant ---------- */
function FloorPlant() {
  return (
    <group position={[-0.4, 0, -1.5]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.3, 0.22, 0.5, 24]} />
        <meshStandardMaterial color={C.plantPot} />
      </mesh>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.3, 0.06, 24]} />
        <meshStandardMaterial color="#8a3a20" />
      </mesh>
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const r = 0.05 + Math.random() * 0.1;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * r, 0.6 + Math.random() * 0.3, Math.sin(a) * r]}
            rotation={[
              Math.random() * 0.6 - 0.3,
              Math.random() * Math.PI,
              Math.random() * 0.6 - 0.3,
            ]}
            castShadow
          >
            <coneGeometry args={[0.07, 0.6, 6]} />
            <meshStandardMaterial color={C.plant} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Cat (curled & sleeping on bed) ---------- */
function Cat() {
  const body = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (body.current) {
      const s = 1 + Math.sin(t * 1.4) * 0.015;
      body.current.scale.set(1 + (s - 1) * 0.6, s, 1 + (s - 1) * 0.8);
    }
    if (tail.current) {
      tail.current.rotation.y = -0.28 + Math.sin(t * 1.1) * 0.04;
      tail.current.rotation.z = 0.18 + Math.sin(t * 0.8) * 0.03;
    }
  });

  const fur = "#d88b4a";
  const furDark = "#6f4630";
  const furLight = "#f0b66f";
  const cream = "#fff0cf";
  const pink = "#e89a9a";

  return (
    <group position={CAT_POSITION} rotation={[0, -0.24, 0]} scale={[0.72, 0.72, 0.72]}>
      <group ref={body}>
        <mesh position={[0, 0.11, -0.02]} rotation={[0.05, 0, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.34, 32, 20]} />
          <meshStandardMaterial color={fur} roughness={0.92} />
        </mesh>
        <mesh position={[0.04, 0.13, -0.03]} scale={[1.18, 0.56, 1.48]} castShadow receiveShadow>
          <sphereGeometry args={[0.32, 32, 20]} />
          <meshStandardMaterial color={fur} roughness={0.92} />
        </mesh>

        <mesh position={[-0.14, 0.21, 0.08]} rotation={[0.18, 0.1, -0.22]} castShadow>
          <sphereGeometry args={[0.12, 18, 12]} />
          <meshStandardMaterial color={furLight} roughness={0.9} />
        </mesh>
        <mesh position={[0.14, 0.2, -0.18]} rotation={[0.05, -0.1, 0.28]} castShadow>
          <sphereGeometry args={[0.11, 18, 12]} />
          <meshStandardMaterial color={furDark} roughness={0.9} />
        </mesh>

        <group position={[0.03, 0.27, 0.28]} rotation={[-0.04, 0.06, 0]}>
          <mesh scale={[1.05, 0.9, 0.86]} castShadow receiveShadow>
            <sphereGeometry args={[0.19, 32, 20]} />
            <meshStandardMaterial color={fur} roughness={0.9} />
          </mesh>

          <mesh position={[-0.105, 0.15, -0.015]} rotation={[0.12, 0.05, 0.35]} castShadow>
            <coneGeometry args={[0.065, 0.16, 4]} />
            <meshStandardMaterial color={fur} roughness={0.86} />
          </mesh>
          <mesh position={[0.105, 0.15, -0.015]} rotation={[0.12, -0.05, -0.35]} castShadow>
            <coneGeometry args={[0.065, 0.16, 4]} />
            <meshStandardMaterial color={fur} roughness={0.86} />
          </mesh>
          <mesh
            position={[-0.1, 0.145, 0]}
            rotation={[0.12, 0.05, 0.35]}
            scale={[0.58, 0.62, 0.58]}
          >
            <coneGeometry args={[0.055, 0.13, 4]} />
            <meshStandardMaterial color={pink} roughness={0.9} />
          </mesh>
          <mesh
            position={[0.1, 0.145, 0]}
            rotation={[0.12, -0.05, -0.35]}
            scale={[0.58, 0.62, 0.58]}
          >
            <coneGeometry args={[0.055, 0.13, 4]} />
            <meshStandardMaterial color={pink} roughness={0.9} />
          </mesh>

          <mesh position={[0, -0.035, 0.15]} scale={[1.2, 0.68, 0.35]}>
            <sphereGeometry args={[0.075, 18, 10]} />
            <meshStandardMaterial color={cream} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.02, 0.21]} scale={[1, 0.72, 0.65]}>
            <sphereGeometry args={[0.018, 12, 8]} />
            <meshStandardMaterial color={pink} roughness={0.8} />
          </mesh>

          <Box
            args={[0.055, 0.006, 0.006]}
            position={[-0.065, 0.025, 0.17]}
            rotation={[0, 0, -0.12]}
            color="#1a1a1a"
          />
          <Box
            args={[0.055, 0.006, 0.006]}
            position={[0.065, 0.025, 0.17]}
            rotation={[0, 0, 0.12]}
            color="#1a1a1a"
          />

          {[-1, 1].map((side) =>
            [-0.028, 0, 0.028].map((y, i) => (
              <Box
                key={`${side}-${i}`}
                args={[0.12, 0.004, 0.004]}
                position={[side * 0.115, -0.04 + y, 0.195]}
                rotation={[0, side * 0.16, side * (0.12 - i * 0.08)]}
                color={cream}
              />
            )),
          )}
        </group>

        <group ref={tail} position={[0.23, 0.12, -0.16]} rotation={[0.08, -0.28, 0.18]}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              position={[Math.sin(i * 0.55) * 0.08, 0.01 + i * 0.004, -i * 0.065]}
              rotation={[Math.PI / 2.8, 0.15 + i * 0.08, 0.18]}
              castShadow
            >
              <capsuleGeometry args={[0.047 - i * 0.002, 0.075, 8, 12]} />
              <meshStandardMaterial color={i % 3 === 1 ? furLight : furDark} roughness={0.9} />
            </mesh>
          ))}
        </group>

        <mesh
          position={[-0.14, 0.045, 0.25]}
          scale={[1.1, 0.65, 0.75]}
          rotation={[0.12, 0.15, -0.05]}
          castShadow
        >
          <sphereGeometry args={[0.07, 16, 10]} />
          <meshStandardMaterial color={cream} roughness={0.9} />
        </mesh>
        <mesh
          position={[0.13, 0.042, 0.22]}
          scale={[1.05, 0.6, 0.75]}
          rotation={[0.12, -0.15, 0.05]}
          castShadow
        >
          <sphereGeometry args={[0.065, 16, 10]} />
          <meshStandardMaterial color={cream} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}
/* ---------- Scene ---------- */
function Scene({ onSelect }: { onSelect: (k: HotspotKey) => void }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#fff5e0", "#3a2a1a", 0.4]} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <pointLight position={[-3, 3, 3]} intensity={0.4} color={C.rug} />

      <Shell onSelect={onSelect} />
      <Rug />
      <DeskSetup onSelect={onSelect} />
      <Chair />
      <Developer onSelect={onSelect} />
      <Bed />
      <Bookshelf />
      <FloorPlant />
      <Cat />

      <ContactShadows position={[0, 0.005, 0]} opacity={0.35} blur={2} scale={14} />

      <OrbitControls
        enablePan={false}
        minDistance={7}
        maxDistance={14}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.4}
        autoRotate={false}
        target={[0, 1, 0]}
      />
    </>
  );
}

export default function Room3D({ onSelect }: { onSelect?: (k: HotspotKey) => void }) {
  const handle = onSelect ?? (() => {});

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Canvas
        shadows
        camera={{ position: [9, 7, 9], fov: 35 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#0e0f12"]} />
        <fog attach="fog" args={["#0e0f12", 18, 30]} />
        <Suspense fallback={null}>
          <Scene onSelect={handle} />
        </Suspense>
      </Canvas>
    </div>
  );
}
