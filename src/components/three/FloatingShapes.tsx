import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type ShapeKind = "coin" | "bar";

type ShapeDef = {
  kind: ShapeKind;
  docY: number; // 0..1 position along the page where this shape "lives"
  x: number;
  z: number;
  size: number;
  spin: number;
  color: string;
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Fintech-flavored drifting field: thin wireframe "coins" (a nod to Coinbase /
// crypto) and small candle-style bars (a nod to market-data work). Kept sparse,
// small, and dim -- background texture, not the main event.
function makeShapes(count: number): ShapeDef[] {
  const rand = seededRandom(42);
  const colors = ["#17e88f", "#ff5c5c", "#ffb020"];
  const shapes: ShapeDef[] = [];
  for (let i = 0; i < count; i++) {
    shapes.push({
      kind: rand() > 0.5 ? "coin" : "bar",
      docY: i / count + rand() * (1 / count) * 0.6,
      x: (rand() - 0.5) * 10,
      z: -4 - rand() * 5,
      size: 0.16 + rand() * 0.2,
      spin: 0.15 + rand() * 0.35,
      color: colors[Math.floor(rand() * colors.length)],
    });
  }
  return shapes;
}

function Shape({ def, progressRef }: { def: ShapeDef; progressRef: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null);
  const span = 26; // vertical world-units spanned by the whole scroll range

  useFrame((state, delta) => {
    if (!ref.current) return;
    const p = progressRef.current;
    let rel = def.docY - p;
    rel = ((rel + 0.5) % 1 + 1) % 1 - 0.5;
    ref.current.position.y = rel * span;
    ref.current.position.x = def.x + Math.sin(state.clock.elapsedTime * 0.12 + def.docY * 10) * 0.35;
    ref.current.rotation.x += delta * def.spin;
    ref.current.rotation.y += delta * def.spin * 0.6;
  });

  return (
    <mesh ref={ref} position={[def.x, 0, def.z]}>
      {def.kind === "coin" ? (
        <cylinderGeometry args={[def.size, def.size, def.size * 0.16, 20]} />
      ) : (
        <boxGeometry args={[def.size * 0.5, def.size * 1.6, def.size * 0.5]} />
      )}
      <meshBasicMaterial color={def.color} wireframe transparent opacity={0.28} />
    </mesh>
  );
}

export default function FloatingShapes({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const shapes = useMemo(() => makeShapes(16), []);
  return (
    <>
      {shapes.map((def, i) => (
        <Shape key={i} def={def} progressRef={progressRef} />
      ))}
    </>
  );
}
